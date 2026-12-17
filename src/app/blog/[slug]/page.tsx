import { cache } from 'react';
import type { Metadata } from 'next';
import { getPostBySlug, getPublishedPosts, getBlogComments } from '@/actions/blog';
import BlogPostPage from '@/components/BlogPostPage';
import { notFound } from 'next/navigation';
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from '@/lib/site';

// generateMetadata and the page both need the post; cache() makes that one query.
const loadPost = cache(async (slug: string) => {
    const res = await getPostBySlug(slug);
    return res.success && res.data ? res.data : null;
});

function describe(post: { excerpt: string | null; title: string }) {
    return (post.excerpt || `${post.title}, from the Bold Ideas blog.`).slice(0, 300);
}

function absolute(url: string | null) {
    if (!url) return undefined;
    return url.startsWith('http') ? url : `${SITE_URL}${url.startsWith('/') ? '' : '/'}${url}`;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const post = await loadPost(slug);
    if (!post) return { title: 'Post not found | Bold Ideas', robots: { index: false } };

    const description = describe(post);
    const image = absolute(post.coverImage);
    const published = (post.publishedAt ?? post.createdAt)?.toISOString();
    return {
        title: `${post.title} | Bold Ideas`,
        description,
        alternates: { canonical: `/blog/${post.slug}` },
        openGraph: {
            title: post.title,
            description,
            url: `${SITE_URL}/blog/${post.slug}`,
            siteName: SITE_NAME,
            type: 'article',
            publishedTime: published,
            modifiedTime: post.updatedAt?.toISOString(),
            images: [image ? { url: image } : DEFAULT_OG_IMAGE],
        },
    };
}

export default async function BlogPostRoute({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const [post, allPostsRes] = await Promise.all([loadPost(slug), getPublishedPosts()]);

    if (!post) {
        notFound();
    }

    const allPosts = allPostsRes.data || [];
    const currentIndex = allPosts.findIndex(p => p.id === post.id);
    const nextPost = currentIndex > 0 ? allPosts[currentIndex - 1] : null;

    const commentsRes = await getBlogComments(post.id);
    const comments = commentsRes.success ? commentsRes.data || [] : [];

    // Related posts: exclude current post, take up to 3
    const relatedPosts = allPosts
        .filter(p => p.id !== post.id && p.status === 'published')
        .slice(0, 3);

    const blogUrl = `${SITE_URL}/blog/${post.slug}`;

    const articleJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.title,
        description: describe(post),
        url: blogUrl,
        mainEntityOfPage: blogUrl,
        image: absolute(post.coverImage),
        datePublished: (post.publishedAt ?? post.createdAt)?.toISOString(),
        dateModified: (post.updatedAt ?? post.publishedAt ?? post.createdAt)?.toISOString(),
        // Named inline as well as by @id: search engines read each page on its own.
        author: { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: SITE_NAME, url: SITE_URL },
        publisher: {
            '@type': 'Organization',
            '@id': `${SITE_URL}/#organization`,
            name: SITE_NAME,
            logo: { '@type': 'ImageObject', url: `${SITE_URL}/boldideas_logo.png` },
        },
    };

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, '\\u003c') }} />
            <BlogPostPage
                post={post}
                nextPost={nextPost ? { title: nextPost.title, slug: nextPost.slug } : undefined}
                comments={comments}
                relatedPosts={relatedPosts.map(p => ({
                    id: p.id,
                    slug: p.slug,
                    title: p.title,
                    coverImage: p.coverImage,
                    publishedAt: p.publishedAt,
                }))}
                blogUrl={blogUrl}
            />
        </>
    );
}
