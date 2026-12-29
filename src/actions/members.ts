'use server'

import { db } from '@/lib/db';
import { users } from '@/lib/db/schema';
import { desc } from 'drizzle-orm';
import { requireStaffOrAdmin } from '@/lib/authz';

export async function getAllUsers() {
    try {
        await requireStaffOrAdmin();
        const data = await db.select({
            id: users.id,
            name: users.name,
            email: users.email,
            avatarUrl: users.avatarUrl,
            role: users.role
        }).from(users).orderBy(desc(users.name));
        return { success: true, data };
    } catch (error) {
        return { success: false, error: 'Failed to fetch users' };
    }
}
