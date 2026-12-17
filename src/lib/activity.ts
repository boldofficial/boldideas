import { db } from '@/lib/db';
import { activityLog } from '@/lib/db/schema';
import { revalidatePath } from 'next/cache';

/** Writes to the activity log. Server-only: not a server action, so the browser cannot forge entries. */
export async function recordActivity({
    userId,
    action,
    details,
    projectId,
    taskId
}: {
    userId: string | null;
    action: string;
    details?: Record<string, unknown>;
    projectId?: string;
    taskId?: string;
}) {
    try {
        await db.insert(activityLog).values({
            userId: userId || null, // Allow null for system activities
            action,
            details: details || {},
            projectId: projectId || null,
            taskId: taskId || null
        });

        if (projectId) revalidatePath(`/admin/projects/${projectId}`);
        revalidatePath('/admin');
        revalidatePath('/staff');

        return { success: true };
    } catch (error) {
        console.error('recordActivity error:', error);
        return { success: false, error: 'Failed to record activity' };
    }
}
