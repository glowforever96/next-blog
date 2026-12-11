import { notFound } from "next/navigation";
import { cache } from "react";
import {
  getAdjacentPosts,
  getAllPostSlugs,
  getPostBySlug,
  PostBody,
  PostHeader,
  PostNavigation,
} from "@/entities/post";
import { Giscus } from "@/features/comments";
import {
  AUTHOR_NAME,
  RSS_ALTERNATE,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
} from "@/shared/lib/site";
import { getReadingTime } from "@/shared/lib/reading-time";

const getPostCached = cache((slug: string) => getPostBySlug(slug));
const getAdjacentPostsCached = cache((slug: string) => getAdjacentPosts(slug));

// generateStaticParams에 없는 slug는 렌더링하지 않고 404를 반환한다
export const dynamicParams = false;

export async function generateStaticParams() {
  const slugs = getAllPostSlugs();
  return slugs.map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostCached(slug);

  if (!post) {
    return {};
  }

  const url = `${SITE_URL}/posts/${slug}`;

  return {
    title: post.title,
    description: post.metaDescription,
    authors: [{ name: post.author, url: `${SITE_URL}/about` }],
    keywords: post.tags,
    openGraph: {
      type: "article",
      locale: "ko_KR",
      url,
      siteName: SITE_NAME,
      title: post.title,
      description: post.metaDescription,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [post.author],
      tags: post.tags,
      images: [
        {
          url: post.thumbnail,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.metaDescription,
      images: [post.thumbnail],
    },
    alternates: {
      canonical: url,
      types: RSS_ALTERNATE,
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostCached(slug);

  if (!post) {
    notFound();
  }

  const [previousPost, nextPost] = getAdjacentPostsCached(slug);
  const readingTime = getReadingTime(post.content);

  const url = `${SITE_URL}/posts/${slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription,
    image: absoluteUrl(post.thumbnail),
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    keywords: post.tags.join(", "),
    inLanguage: "ko-KR",
    author: {
      "@type": "Person",
      name: AUTHOR_NAME,
      url: `${SITE_URL}/about`,
    },
    publisher: {
      "@type": "Person",
      name: AUTHOR_NAME,
      url: SITE_URL,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        // 본문 문자열에 </script>가 들어가도 태그가 닫히지 않도록 <를 이스케이프
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <article>
        <PostHeader
          title={post.title}
          date={post.date}
          tags={post.tags}
          slug={slug}
          readingTime={readingTime}
        />
        <PostBody content={post.content} />
      </article>
      <Giscus />
      <PostNavigation previousPost={previousPost} nextPost={nextPost} />
    </>
  );
}
