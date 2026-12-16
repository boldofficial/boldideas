'use server'

import { db } from '@/lib/db';
import { notifications } from '@/lib/db/schema';
import { eq, desc, and } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';
import { requireCurrentUser } from '@/lib/authz';

// Every action here works on the signed-in user's own notifications only.
// createNotification lives in '@/lib/notifications' so it is not callable from the browser.

export async function getNotifications() {
    try {
        const user = await requireCurrentUser();
        const data = await db.select()
            .from(notifications)
            .where(eq(notifications.userId, user.id))
            .orderBy(desc(notifications.createdAt))
            .limit(50);
        return { success: true, data };
    } catch (error) {
        console.error('getNotifications error:', error);
        return { success: false, error: 'Failed to fetch notifications' };
    }
}

export async function getUnreadCount() {
    try {
        const user = await requireCurrentUser();
        const data = await db.select()
            .from(notifications)
            .where(and(
                eq(notifications.userId, user.id),
                eq(notifications.isRead, false)
            ));
        return { success: true, count: data.length };
    } catch (error) {
        return { success: false, count: 0 };
    }
}

export async function markNotificationRead(notificationId: string) {
    try {
        const user = await requireCurrentUser();
        await db.update(notifications)
            .set({ isRead: true })
            .where(and(eq(notifications.id, notificationId), eq(notifications.userId, user.id)));
        return { success: true };
    } catch (error) {
        return { success: false, error: 'Failed to mark notification as read' };
    }
}

export async function markAllNotificationsRead() {
    try {
        const user = await requireCurrentUser();
        await db.update(notifications)
            .set({ isRead: true })
            .where(eq(notifications.userId, user.id));
        revalidatePath('/staff');
        revalidatePath('/admin');
        return { success: true };
    } catch (error) {
        return { success: false, error: 'Failed to mark all as read' };
    }
}

export async function deleteNotification(notificationId: string) {
    try {
        const user = await requireCurrentUser();
        await db.delete(notifications)
            .where(and(eq(notifications.id, notificationId), eq(notifications.userId, user.id)));
        return { success: true };
    } catch (error) {
        return { success: false, error: 'Failed to delete notification' };
    }
}
