import { db } from '@/lib/db';
import { notifications } from '@/lib/db/schema';

/**
 * Creates an in-app notification. Server-only: this module has no
 * 'use server' directive, so the browser cannot call it to message anyone.
 */
export async function createNotification(
    userId: string,
    type: string,
    title: string,
    message?: string,
    link?: string
) {
    try {
        await db.insert(notifications).values({
            userId,
            type,
            title,
            message: message || null,
            link: link || null,
        });
        return { success: true };
    } catch (error) {
        console.error('createNotification error:', error);
        return { success: false, error: 'Failed to create notification' };
    }
}
