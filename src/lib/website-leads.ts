// Server-only: creates CRM leads from the public website. Not a server action,
// so the browser cannot call it directly; public forms reach it through
// actions that run the spam and rate-limit checks first.

import { after } from 'next/server';
import { revalidatePath } from 'next/cache';
import { eq, sql } from 'drizzle-orm';
import { db } from '@/lib/db';
import { leads, interactions, users } from '@/lib/db/schema';
import { createNotification } from '@/lib/notifications';
import { emailLeadAcknowledgement, emailTeamAboutLead } from '@/lib/lead-emails';

export function getOptionalString(formData: FormData, key: string) {
    const value = formData.get(key);
    if (typeof value !== 'string') return undefined;
    const trimmed = value.trim();
    return trimmed || undefined;
}

export function splitFullName(name: string) {
    const parts = name.trim().split(/\s+/);
    return {
        firstName: parts[0] || '',
        lastName: parts.slice(1).join(' '),
    };
}

export function formatLeadName(lead: { firstName?: string | null; lastName?: string | null; company?: string | null; email?: string | null }) {
    const name = [lead.firstName, lead.lastName].filter(Boolean).join(' ').trim();
    return name || lead.company || lead.email || 'Unnamed lead';
}

export function formatQuoteNotes(formData: FormData) {
    const message = getOptionalString(formData, 'message') || getOptionalString(formData, 'notes') || '';
    const features = getOptionalString(formData, 'features');
    const packageInterest = getOptionalString(formData, 'package') || getOptionalString(formData, 'type');
    const budget = getOptionalString(formData, 'budget');
    const timeline = getOptionalString(formData, 'timeline');
    const callback = getOptionalString(formData, 'callback') || getOptionalString(formData, 'callbackRequest');

    const lines = [
        packageInterest ? `Package / request type: ${packageInterest}` : null,
        features ? `Requested features: ${features}` : null,
        budget ? `Budget: ${budget}` : null,
        timeline ? `Timeline: ${timeline}` : null,
        callback ? `Callback preference: ${callback}` : null,
        message ? `Message: ${message}` : null,
    ].filter(Boolean);

    return lines.join('\n');
}

export async function findLeadByEmail(email: string) {
    if (!email.trim()) return undefined;
    const normalizedEmail = email.toLowerCase();
    const [existingLead] = await db.select()
        .from(leads)
        .where(sql`lower(${leads.email}) = ${normalizedEmail}`)
        .limit(1);
    return existingLead;
}

export async function notifyAdmins(title: string, message: string, link: string) {
    const admins = await db.select({ id: users.id })
        .from(users)
        .where(eq(users.role, 'admin'))
        .limit(8);

    for (const admin of admins) {
        await createNotification(admin.id, 'lead_created', title, message, link);
    }
}

/** Emails the team and the prospect after the response is sent, so a slow mail server never delays the form. */
function sendLeadEmails(heading: string, formData: FormData, notes: string, leadId: string) {
    const name = getOptionalString(formData, 'name') || '';
    const email = getOptionalString(formData, 'email') || '';
    after(async () => {
        await emailTeamAboutLead({
            heading,
            name,
            email,
            phone: getOptionalString(formData, 'phone'),
            company: getOptionalString(formData, 'company'),
            interest: getOptionalString(formData, 'serviceInterest'),
            details: notes,
            leadId,
        });
        if (email) await emailLeadAcknowledgement(email, name);
    });
}

export async function createWebsiteLead(formData: FormData) {
    const fullName = getOptionalString(formData, 'name') || '';
    const { firstName, lastName } = splitFullName(fullName);
    const normalized = new FormData();

    normalized.set('firstName', firstName);
    normalized.set('lastName', lastName);
    normalized.set('email', getOptionalString(formData, 'email') || '');
    normalized.set('phone', getOptionalString(formData, 'phone') || '');
    normalized.set('company', getOptionalString(formData, 'company') || '');
    normalized.set('source', getOptionalString(formData, 'source') || 'website');
    normalized.set('serviceInterest', getOptionalString(formData, 'serviceInterest') || 'Website inquiry');
    normalized.set('priority', getOptionalString(formData, 'priority') || 'high');
    normalized.set('notes', formatQuoteNotes(formData));

    const email = getOptionalString(normalized, 'email');
    const notes = getOptionalString(normalized, 'notes') || 'No message provided.';

    try {
        const existingLead = email ? await findLeadByEmail(email) : undefined;

        if (existingLead) {
            await db.update(leads)
                .set({
                    firstName: firstName || existingLead.firstName,
                    lastName: lastName || existingLead.lastName,
                    phone: getOptionalString(normalized, 'phone') || existingLead.phone,
                    company: getOptionalString(normalized, 'company') || existingLead.company,
                    source: getOptionalString(normalized, 'source') || existingLead.source,
                    serviceInterest: getOptionalString(normalized, 'serviceInterest') || existingLead.serviceInterest,
                    priority: getOptionalString(normalized, 'priority') || existingLead.priority,
                    status: existingLead.status === 'lost' ? 'new' : existingLead.status,
                    updatedAt: new Date(),
                })
                .where(eq(leads.id, existingLead.id));

            await db.insert(interactions).values({
                leadId: existingLead.id,
                type: 'note',
                notes: `New website submission received.\n\n${notes}`,
            });

            revalidatePath('/admin/crm');
            revalidatePath(`/admin/crm/${existingLead.id}`);
            await notifyAdmins(
                'Website Lead Updated',
                `${formatLeadName({ firstName, lastName, email })} submitted another website inquiry`,
                `/admin/crm/${existingLead.id}`
            );
            sendLeadEmails('Returning lead sent another enquiry', formData, notes, existingLead.id);
            return { success: true, id: existingLead.id, duplicate: true };
        }

        const [newLead] = await db.insert(leads).values({
            firstName: firstName || null,
            lastName: lastName || null,
            email: email || null,
            phone: getOptionalString(normalized, 'phone'),
            company: getOptionalString(normalized, 'company'),
            source: getOptionalString(normalized, 'source') || 'website',
            serviceInterest: getOptionalString(normalized, 'serviceInterest') || 'Website inquiry',
            priority: getOptionalString(normalized, 'priority') || 'high',
            notes: getOptionalString(normalized, 'notes'),
            status: 'new',
        }).returning({ id: leads.id });

        revalidatePath('/admin/crm');
        await notifyAdmins(
            'New Website Lead',
            `${formatLeadName({ firstName, lastName, email })} submitted a website inquiry`,
            `/admin/crm/${newLead.id}`
        );
        sendLeadEmails('New website lead', formData, notes, newLead.id);
        return { success: true, id: newLead.id };
    } catch (error) {
        console.error('Error creating website lead:', error);
        return { success: false, error: 'Failed to create lead' };
    }
}
