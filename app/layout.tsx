import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import {
  AUTHOR_NAME,
  DEFAULT_OG_IMAGE,
  RSS_ALTERNATE,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@/shared/lib/site";
import Header from "@/widgets/header/ui/header";
import Footer from "@/widgets/footer/ui/footer";
import { ThemeProvider } from "@/shared/ui/theme-provider";
import { Toaster } from "sonner";
import { ConsoleGreeting } from "@/features/console-greeting";
import { Analytics } from "@vercel/analytics/next";

const pretendard = localFont({
  src: "../fonts/PretendardVariable.woff2",
  display: "swap",
  weight: "45 920",
  variable: "--font-pretendard",
});

export const metadata: Metadata = {
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,

  metadataBase: new URL(SITE_URL),
  keywords: [
    "프론트엔드",
    "개발 블로그",
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "웹 개발",
    "개발자",
    "권순용",
    "soonyong",
  ],

  authors: [{ name: AUTHOR_NAME, url: `${SITE_URL}/about` }],
  creator: AUTHOR_NAME,
  publisher: AUTHOR_NAME,

  alternates: {
    types: RSS_ALTERNATE,
  },

  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },

  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE.url],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "oA89k8BNf0vB-_YfH6V1TKU4-czFHwBPGNUu5w1aYCc",
    other: {
      "naver-site-verification": "d5697df403763dd880c8c6139d8c47855f835d26",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body className={`${pretendard.className} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Header />
          <main className="py-[74px] max-w-6xl mx-auto px-4 md:py-[84px]">
            {children}
          </main>
          <Toaster position="top-center" />
          <Footer />
          <ConsoleGreeting />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
