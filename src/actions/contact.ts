'use server';

import { db } from '@/lib/db';
import { messages } from '@/lib/db/schema';
import { resend } from '@/lib/resend';
import { createWebsiteLead } from '@/lib/website-leads';
import { guardPublicForm, RATE_LIMIT_MESSAGE, trapFromFormData } from '@/lib/form-guard';
import { requireStaffOrAdmin } from '@/lib/authz';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * The contact page form. Runs the spam checks, then saves the enquiry as a CRM
 * lead; the lead module emails the team and the visitor.
 */
export async function submitContactForm(formData: FormData) {
    const verdict = await guardPublicForm(trapFromFormData(formData));
    if (verdict === 'spam') return { success: true };
    if (verdict === 'rate-limited') return { success: false, error: RATE_LIMIT_MESSAGE };

    const name = String(formData.get('name') ?? '').trim().slice(0, 120);
    const email = String(formData.get('email') ?? '').trim().slice(0, 200);
    const message = String(formData.get('message') ?? '').trim().slice(0, 5000);

    if (!name || !EMAIL_RE.test(email) || !message) {
        return { success: false, error: 'Please add your name, a valid email address and a short message.' };
    }

    const lead = new FormData();
    for (const key of ['phone', 'company', 'serviceInterest', 'service', 'type', 'features'] as const) {
        const value = formData.get(key);
        if (typeof value === 'string' && value.trim()) lead.set(key, value.trim().slice(0, 500));
    }
    lead.set('name', name);
    lead.set('email', email);
    lead.set('message', message);
    lead.set('source', 'website_contact_form');

    const result = await createWebsiteLead(lead);
    return result.success ? { success: true } : { success: false, error: 'We could not send your message. Please try again or email us.' };
}

export async function getMessages() {
    try {
        await requireStaffOrAdmin();
        const { desc } = await import('drizzle-orm');
        const data = await db.select().from(messages).orderBy(desc(messages.createdAt));
        return { success: true, data };
    } catch (error) {
        console.error("Get Messages Error:", error);
        return { success: false, data: [] };
    }
}

export async function markAsRead(id: string) {
    try {
        await requireStaffOrAdmin();
        const { eq } = await import('drizzle-orm');
        await db.update(messages).set({ status: 'read' }).where(eq(messages.id, id));
        return { success: true };
    } catch (error) {
        return { success: false, error: 'Failed to update status' };
    }
}

export async function sendResponse(id: string, email: string, clientName: string, responseContent: string) {
    // console.log(`[sendResponse] Starting...`);
    console.log(`[sendResponse] To: ${email}, ID: ${id}`);
    console.log(`[sendResponse] API Key Present: ${!!process.env.RESEND_API_KEY}`);
    
    try {
    
        await requireStaffOrAdmin();
        const { eq } = await import('drizzle-orm');
        
// 1. Send Email
        // console.log(`[sendResponse] Calling Resend API...`);
        const { data, error } = await resend.emails.send({
            from: process.env.FROM_EMAIL!, 
            to: email,
            subject: 'Response from Bold Ideas',
            html: `
<!DOCTYPE html>
<html>
<head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
    <title>Response from Bold Ideas</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f6f9fc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">
    <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #f6f9fc; padding: 40px 0;">
        <tr>
            <td align="center">
                <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="600" style="background-color: #ffffff; border-radius: 8px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05); overflow: hidden;">
                    <!-- Header -->
                    <tr>
                        <td style="padding: 40px 40px 0 40px; text-align: left;">
                             <h1 style="margin: 0; font-size: 24px; font-weight: 800; color: #002D5B; letter-spacing: -0.5px; text-transform: uppercase;">
                                Bold Ideas<span style="color: #D4AF37;">.</span>
                             </h1>
                        </td>
                    </tr>
                    
                    <!-- Content -->
                    <tr>
                        <td style="padding: 40px;">
                            <p style="margin: 0 0 24px 0; font-size: 16px; color: #334155;">
                                Dear ${clientName},
                            </p>
                            <div style="font-size: 16px; line-height: 1.6; color: #334155;">
                                ${responseContent.replace(/\n/g, '<br/>')}
                            </div>
                            <p style="margin: 32px 0 0 0; font-size: 16px; color: #334155; font-weight: 600;">
                                Best regards,<br/>
                                <span style="color: #002D5B;">The Bold Ideas Team</span>
                            </p>
                        </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                        <td style="background-color: #f8fafc; padding: 24px 40px; border-top: 1px solid #e2e8f0; text-align: center;">
                            <p style="margin: 0; font-size: 12px; color: #94a3b8; line-height: 1.5;">
                                &copy; ${new Date().getFullYear()} Bold Ideas Innovation. All rights reserved.<br/>
                                <a href="https://getboldideas.com" style="color: #002D5B; text-decoration: none; font-weight: 600;">getboldideas.com</a>
                            </p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
            `
        });

        if (error) {
            console.error("[sendResponse] Resend API Error:", error);
            return { success: false, error: 'Resend API returned error: ' + error.message };
        }

        // console.log(`[sendResponse] Email sent successfully. ID: ${data?.id}`);

        // 2. Update Status in DB
        // console.log(`[sendResponse] Updating DB status...`);
        await db.update(messages).set({ status: 'replied' }).where(eq(messages.id, id));

        return { success: true };
    } catch (error: any) {
        console.error("[sendResponse] Catch Error:", error);
        return { success: false, error: 'Failed to send response: ' + error.message };
    }
}

export async function markAsUnread(id: string) {
    try {
        await requireStaffOrAdmin();
        const { eq } = await import('drizzle-orm');
        await db.update(messages).set({ status: 'new' }).where(eq(messages.id, id));
        return { success: true };
    } catch (error) {
        return { success: false, error: 'Failed to update status' };
    }
}

export async function deleteMessage(id: string) {
    try {
        await requireStaffOrAdmin();
        const { eq } = await import('drizzle-orm');
        await db.delete(messages).where(eq(messages.id, id));
        return { success: true };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}
