export const SITE_URL = "https://www.glowforever96.dev";
export const SITE_NAME = "soonyong.devlog";
export const SITE_DESCRIPTION =
  "프론트엔드 개발자 권순용의 개발 블로그입니다. React, Next.js, TypeScript 등 웹 개발 관련 지식과 경험을 공유합니다.";
export const AUTHOR_NAME = "권순용";

// 1200x630 기본 공유 이미지. 글은 각자 썸네일을 쓴다.
export const DEFAULT_OG_IMAGE = {
  url: "/images/og-default.png",
  width: 1200,
  height: 630,
  alt: SITE_NAME,
};

export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).toString();
}

// 페이지에서 alternates를 지정하면 레이아웃의 alternates를 통째로 덮으므로 함께 넣어 준다.
export const RSS_ALTERNATE = {
  "application/rss+xml": [{ url: "/rss.xml", title: SITE_NAME }],
};
