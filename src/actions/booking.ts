'use server'

import { db } from '@/lib/db';
import { leads, tasks } from '@/lib/db/schema';
import { revalidatePath } from 'next/cache';
import { after } from 'next/server';
import { createNotification } from '@/lib/notifications';
import { guardPublicForm, RATE_LIMIT_MESSAGE, trapFromFormData } from '@/lib/form-guard';
import { emailLeadAcknowledgement, emailTeamAboutLead } from '@/lib/lead-emails';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function getOptionalString(formData: FormData, key: string) {
    const value = formData.get(key);
    if (typeof value !== 'string') return undefined;
    const trimmed = value.trim();
    return trimmed || undefined;
}

export async function submitBooking(formData: FormData) {
    const verdict = await guardPublicForm(trapFromFormData(formData));
    if (verdict === 'spam') return { success: true };
    if (verdict === 'rate-limited') return { success: false, error: RATE_LIMIT_MESSAGE };

    const name = (getOptionalString(formData, 'name') || '').slice(0, 120);
    const email = (getOptionalString(formData, 'email') || '').slice(0, 200);
    const date = getOptionalString(formData, 'date') || '';
    const time = getOptionalString(formData, 'time') || '';
    const notes = (getOptionalString(formData, 'notes') || '').slice(0, 2000);

    if (!name || !EMAIL_RE.test(email) || !DATE_RE.test(date) || !TIME_RE.test(time)) {
        return { success: false, error: 'Please add your name, a valid email, a date and a time.' };
    }

    const parts = name.trim().split(/\s+/);
    const firstName = parts[0] || 'New';
    const lastName = parts.slice(1).join(' ') || 'Lead';

    const appointmentDate = new Date(`${date}T${time}:00`);

    try {
        // 1. Create a lead
        const [newLead] = await db.insert(leads).values({
            firstName,
            lastName,
            email,
            source: 'website_booking',
            serviceInterest: 'Strategy call',
            priority: 'high',
            notes: `Booking requested: ${date} at ${time}\n\n${notes}`,
            nextFollowUpAt: appointmentDate,
        }).returning({ id: leads.id });

        // 2. Create a task for the admin calendar
        await db.insert(tasks).values({
            title: `Strategy call — ${name}`,
            description: `Booking from ${name} (${email}) on ${date} at ${time}\n\n${notes}`,
            status: 'todo',
            priority: 'high',
            dueDate: appointmentDate,
        });

        // 3. Notify admins
        try {
            const { users } = await import('@/lib/db/schema');
            const { eq } = await import('drizzle-orm');
            const admins = await db.select({ id: users.id })
                .from(users)
                .where(eq(users.role, 'admin'))
                .limit(5);

            for (const admin of admins) {
                await createNotification(
                    admin.id,
                    'lead_created',
                    'New Strategy Call Booking',
                    `${name} booked a strategy call on ${date} at ${time}`,
                    `/admin/crm/${newLead.id}`
                );
            }
        } catch (notifError) {
            console.error('Failed to send admin notifications:', notifError);
        }

        after(async () => {
            await emailTeamAboutLead({
                heading: 'New strategy call booking',
                name,
                email,
                interest: 'Strategy call',
                details: `Requested: ${date} at ${time}${notes ? `\n\n${notes}` : ''}`,
                leadId: newLead.id,
            });
            await emailLeadAcknowledgement(email, name);
        });

        revalidatePath('/admin/calendar');
        revalidatePath('/admin/crm');
        revalidatePath('/admin');

        return { success: true };
    } catch (error) {
        console.error('Booking error:', error);
        return { success: false, error: 'Failed to submit booking. Please try again.' };
    }
}
