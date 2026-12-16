'use server'

import { db } from '@/lib/db';
import { invoices } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';
import { recordActivity } from '@/lib/activity';
import { requireAdmin } from '@/lib/authz';
import { advanceDate, type RecurringFrequency } from '@/lib/recurring-invoices';

/**
 * Set up an existing invoice as a recurring template.
 */
export async function enableRecurringInvoice(
    invoiceId: string,
    frequency: RecurringFrequency,
    endDate?: string | null
) {
    try {
        await requireAdmin();
        const [invoice] = await db.select().from(invoices).where(eq(invoices.id, invoiceId)).limit(1);
        if (!invoice) return { success: false, error: 'Invoice not found' };

        // Calculate next date from today
        const nextDate = advanceDate(new Date(), frequency);

        await db.update(invoices).set({
            isRecurring: true,
            recurringFrequency: frequency,
            recurringNextDate: nextDate,
            recurringEndDate: endDate ? new Date(endDate) : null,
            updatedAt: new Date(),
        }).where(eq(invoices.id, invoiceId));

        revalidatePath('/admin/finance');
        revalidatePath(`/admin/finance/invoice/${invoiceId}`);

        await recordActivity({
            userId: null,
            action: 'recurring_invoice_enabled',
            details: {
                invoiceId: invoiceId.slice(0, 8),
                invoiceNumber: invoice.invoiceNumber,
                frequency,
                nextDate: nextDate.toISOString(),
                endDate: endDate || null,
            },
        });

        return { success: true, nextDate };
    } catch (error) {
        console.error('[enableRecurringInvoice] Error:', error);
        return { success: false, error: 'Failed to enable recurring invoice' };
    }
}

/**
 * Disable recurring for an invoice.
 */
export async function disableRecurringInvoice(invoiceId: string) {
    try {
        await requireAdmin();
        const [invoice] = await db.select().from(invoices).where(eq(invoices.id, invoiceId)).limit(1);
        if (!invoice) return { success: false, error: 'Invoice not found' };

        await db.update(invoices).set({
            isRecurring: false,
            recurringFrequency: null,
            recurringNextDate: null,
            updatedAt: new Date(),
        }).where(eq(invoices.id, invoiceId));

        revalidatePath('/admin/finance');
        revalidatePath(`/admin/finance/invoice/${invoiceId}`);

        await recordActivity({
            userId: null,
            action: 'recurring_invoice_disabled',
            details: {
                invoiceId: invoiceId.slice(0, 8),
                invoiceNumber: invoice.invoiceNumber,
            },
        });

        return { success: true };
    } catch (error) {
        console.error('[disableRecurringInvoice] Error:', error);
        return { success: false, error: 'Failed to disable recurring invoice' };
    }
}
