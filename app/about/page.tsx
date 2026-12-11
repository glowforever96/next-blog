import AboutBody from "@/widgets/about/ui/about-body";
import AboutHeader from "@/widgets/about/ui/about-header";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/shared/lib/site";
import { Metadata } from "next";

export function generateMetadata(): Metadata {
  return {
    // 레이아웃 template이 붙어 "About - 권순용 | soonyong.devlog"가 된다
    title: "About - 권순용",
    description:
      "사용자 경험에 진심인 주니어 프론트엔드 개발자 권순용입니다. 1px의 차이도 놓치지 않는 꼼꼼함으로 더 나은 사용자 경험을 만들어 가고 있습니다. 프론트엔드를 깊이 탐구하면서도 새로운 기술에 늘 열려 있으며, 앞으로는 더 넓은 시야를 가진 소프트웨어 엔지니어로 성장하고자 합니다.",
    keywords: [
      "권순용",
      "프론트엔드 개발자",
      "Frontend Developer",
      "React",
      "Next.js",
      "TypeScript",
      "소프트웨어 엔지니어",
      "서울",
    ],
    openGraph: {
      title: `About - 권순용 | ${SITE_NAME}`,
      description:
        "사용자 경험에 진심인 프론트엔드 개발자 권순용입니다. React, Next.js, TypeScript를 주로 사용합니다.",
      url: `${SITE_URL}/about`,
      siteName: SITE_NAME,
      locale: "ko_KR",
      type: "profile",
      images: [DEFAULT_OG_IMAGE],
    },
    alternates: {
      canonical: `${SITE_URL}/about`,
    },
  };
}

export default function AboutPage() {
  return (
    <section className="w-full max-w-screen-lg mx-auto px-4 sm:px-6 md:px-8 py-8">
      <AboutHeader />
      <div className="h-px bg-border my-8" />
      <AboutBody />
    </section>
  );
}
