'use server';

import { db } from '@/lib/db';
import { posts, comments, users } from '@/lib/db/schema';
import { and, desc, eq } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { getCurrentUser, requireStaffOrAdmin } from '@/lib/authz';

export async function createPost(formData: FormData) {
    const title = formData.get('title') as string;
    const slug = formData.get('slug') as string;
    const excerpt = formData.get('excerpt') as string;
    const contentJson = formData.get('content') as string; // JSON string
    const status = formData.get('status') as string; // 'draft' | 'published'
    const coverImage = formData.get('coverImage') as string;

    if (!title || !slug) {
        return { success: false, error: "Title and Slug are required" };
    }

    try {

        await requireStaffOrAdmin();
        await db.insert(posts).values({
            title,
            slug,
            excerpt,
            content: JSON.parse(contentJson),
            status: status || 'draft',
            coverImage: coverImage || null,
            publishedAt: status === 'published' ? new Date() : null,
        });

        revalidatePath('/blog');
        revalidatePath('/admin/blog');
        return { success: true };
    } catch (error: any) {
        console.error("Failed to create post:", error);
        return { success: false, error: error.message };
    }
}

export async function updatePost(id: string, formData: FormData) {
    const title = formData.get('title') as string;
    const slug = formData.get('slug') as string;
    const excerpt = formData.get('excerpt') as string;
    const contentJson = formData.get('content') as string;
    const status = formData.get('status') as string;
    const coverImage = formData.get('coverImage') as string;

    try {

        await requireStaffOrAdmin();
        await db.update(posts).set({
            title,
            slug,
            excerpt,
            content: JSON.parse(contentJson),
            status,
            coverImage: coverImage || null,
            publishedAt: status === 'published' ? new Date() : null,
            updatedAt: new Date(),
        }).where(eq(posts.id, id));

        revalidatePath('/blog');
        revalidatePath('/admin/blog');
        return { success: true };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}

export async function getPosts() {
    try {
        await requireStaffOrAdmin();
        const allPosts = await db.select().from(posts).orderBy(desc(posts.createdAt));
        return { success: true, data: allPosts };
    } catch (error) {
        return { success: false, error: "Failed to fetch posts" };
    }
}

export async function getPost(id: string) {
    try {
        await requireStaffOrAdmin();
        const post = await db.select().from(posts).where(eq(posts.id, id));
        if (post.length === 0) return { success: false, error: "Post not found" };
        return { success: true, data: post[0] };
    } catch (error) {
        return { success: false, error: "Failed to fetch post" };
    }
}

/** Public list: published posts only, safe for any visitor. */
export async function getPublishedPosts() {
    try {
        const data = await db.select().from(posts)
            .where(eq(posts.status, 'published'))
            .orderBy(desc(posts.createdAt));
        return { success: true, data };
    } catch (error) {
        return { success: false, error: "Failed to fetch posts" };
    }
}

/** Public single post: drafts are never served, even to someone who guesses the slug. */
export async function getPostBySlug(slug: string) {
    try {
        const post = await db.select().from(posts)
            .where(and(eq(posts.slug, slug), eq(posts.status, 'published')));
        if (post.length === 0) return { success: false, error: "Post not found" };
        return { success: true, data: post[0] };
    } catch (error) {
        return { success: false, error: "Failed to fetch post" };
    }
}

/** Editor lookup by slug, drafts included. Team only. */
export async function getPostBySlugForEditing(slug: string) {
    try {
        await requireStaffOrAdmin();
        const post = await db.select().from(posts).where(eq(posts.slug, slug));
        if (post.length === 0) return { success: false, error: "Post not found" };
        return { success: true, data: post[0] };
    } catch (error) {
        return { success: false, error: "Failed to fetch post" };
    }
}

export async function getBlogComments(postId: string) {
    try {
        const data = await db.select({
            id: comments.id,
            content: comments.content,
            attachmentUrl: comments.attachmentUrl,
            createdAt: comments.createdAt,
            userName: users.name,
            userAvatar: users.avatarUrl,
            guestName: comments.guestName,
        })
            .from(comments)
            .leftJoin(users, eq(comments.userId, users.id))
            .where(eq(comments.postId, postId))
            .orderBy(desc(comments.createdAt));

        return { success: true, data };
    } catch (error) {
        return { success: false, error: 'Failed to fetch comments' };
    }
}

export async function postBlogComment(formData: FormData) {
    const postId = String(formData.get('postId') ?? '');
    const content = String(formData.get('content') ?? '').trim().slice(0, 5000);
    const guestName = String(formData.get('guestName') ?? '').trim().slice(0, 80);

    if (!content) return { success: false, error: 'Content is required' };
    if (!postId) return { success: false, error: 'Post ID is required' };

    try {
        // Comments go only on published posts, and the author comes from the session:
        // a signed-in user is credited as themselves, everyone else as a guest.
        const [post] = await db.select({ id: posts.id }).from(posts)
            .where(and(eq(posts.id, postId), eq(posts.status, 'published')));
        if (!post) return { success: false, error: 'Post not found' };
        const user = await getCurrentUser();

        await db.insert(comments).values({
            postId,
            content,
            userId: user?.id ?? null,
            guestName: user ? null : guestName || null,
        });

        revalidatePath('/blog');
        return { success: true };
    } catch (error) {
        return { success: false, error: 'Failed to post comment' };
    }
}

export async function deletePost(id: string) {
    try {
        await requireStaffOrAdmin();
        await db.delete(posts).where(eq(posts.id, id));
        revalidatePath('/admin/blog');
        return { success: true };
    } catch (error) {
        return { success: false, error: "Failed to delete post" };
    }
}
