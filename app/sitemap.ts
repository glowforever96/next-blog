import { MetadataRoute } from "next";
import { getAllPosts } from "@/entities/post/api/mdx";
import { SITE_URL } from "@/shared/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();

  const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE_URL}/posts/${post.slug}`,
    lastModified: new Date(post.updated ?? post.date),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  // 목록 페이지는 가장 최근 글이 바뀐 날에 바뀐다. 빌드 시각(new Date())을 넣으면
  // 배포할 때마다 날짜가 바뀌어 검색엔진이 lastModified를 신뢰하지 않게 된다.
  const latest = posts
    .map((post) => new Date(post.updated ?? post.date).getTime())
    .reduce((a, b) => Math.max(a, b), 0);
  const listLastModified = latest ? new Date(latest) : undefined;

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: listLastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/archive`,
      lastModified: listLastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/about`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/guestbook`,
      changeFrequency: "weekly",
      priority: 0.5,
    },
  ];

  return [...staticPages, ...postEntries];
}
