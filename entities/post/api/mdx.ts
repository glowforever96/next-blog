import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { BlogPost, SearchPost } from "@/shared/types";
import { getTime } from "date-fns";

const postsDirectory = path.join(process.cwd(), "content/posts");

function getPostFileNames(): string[] {
  return fs
    .readdirSync(postsDirectory)
    .filter((fileName) => fileName.endsWith(".mdx"));
}

export function getAllPosts(category?: string, tag?: string): BlogPost[] {
  const fileNames = getPostFileNames();

  const allPostsData = fileNames.map((fileName) => {
    const slug = fileName.replace(/\.mdx$/, "");
    const fullPath = path.join(postsDirectory, fileName);

    const fileContents = fs.readFileSync(fullPath, "utf8");

    // gray-matter로 frontmatter 파싱
    const { data, content } = matter(fileContents);

    return {
      slug,
      title: data.title,
      date: data.date,
      updated: data.updated,
      description: data.description,
      metaDescription: data.metaDescription,
      parentCategory: data.parentCategory,
      tags: data.tags,
      author: data.author,
      thumbnail: data.thumbnail,
      content,
    };
  });

  let filteredPosts = allPostsData;
  if (category) {
    filteredPosts = filteredPosts.filter(
      (post) => post.parentCategory === category
    );
  }

  if (tag) {
    filteredPosts = filteredPosts.filter((post) => post.tags.includes(tag));
  }

  return filteredPosts.sort((a, b) => getTime(b.date) - getTime(a.date));
}

// 검색 다이얼로그(클라이언트)에 넘길 최소 필드. 본문을 포함하면 모든 페이지의
// RSC 페이로드에 전체 글 본문이 실려 HTML이 수백 KB 커진다.
export function getSearchPosts(): SearchPost[] {
  return getAllPosts().map(({ slug, title, description }) => ({
    slug,
    title,
    description,
  }));
}

export function getPostBySlug(slug: string): BlogPost | null {
  const fullPath = path.join(postsDirectory, `${slug}.mdx`);

  if (!fs.existsSync(fullPath)) {
    return null;
  }

  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  return {
    slug,
    title: data.title,
    date: data.date,
    updated: data.updated,
    description: data.description,
    metaDescription: data.metaDescription,
    parentCategory: data.parentCategory,
    tags: data.tags,
    author: data.author,
    thumbnail: data.thumbnail,
    content,
  };
}

export function getAllPostSlugs(): string[] {
  return getPostFileNames().map((fileName) =>
    fileName.replace(/\.mdx$/, "")
  );
}

export function getAdjacentPosts(slug: string) {
  const posts = getAllPosts();
  const index = posts.findIndex((p) => p.slug === slug);

  if (index === -1) {
    return [null, null];
  }

  return [posts[index + 1] ?? null, posts[index - 1] ?? null];
}
