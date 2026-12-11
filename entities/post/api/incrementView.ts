"use server";

import { db } from "@/db";
import { postViewsTable } from "@/db/schema";
import { count, eq, sql } from "drizzle-orm";
import { headers } from "next/headers";

// 서버 액션은 누구나 직접 호출할 수 있으므로 slug 형태를 제한한다
const SLUG_PATTERN = /^[a-z0-9-]{1,100}$/;

async function getViewCount(slug: string) {
  const result = await db
    .select({ total: count() })
    .from(postViewsTable)
    .where(eq(postViewsTable.slug, slug));

  return result[0]?.total ?? 0;
}

// 글 페이지는 빌드 때 정적으로 만들어지므로 조회수는 클라이언트에서 이 액션으로 받아 온다.
// 같은 IP는 24시간에 한 번만 센 뒤, 최신 조회수를 돌려준다.
export async function recordView(slug: string): Promise<number | null> {
  if (!SLUG_PATTERN.test(slug)) {
    return null;
  }

  const headersList = await headers();
  const ip =
    headersList.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";

  const nowIso = new Date().toISOString();
  const oneDayAgoIso = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();

  await db.execute(sql`
    INSERT INTO "post_views" ("slug", "ip", "viewed_at")
    SELECT ${slug}, ${ip}, ${nowIso}
    WHERE NOT EXISTS (
      SELECT 1 FROM "post_views"
      WHERE "slug" = ${slug}
        AND "ip" = ${ip}
        AND "viewed_at" > ${oneDayAgoIso}
    )
  `);

  return getViewCount(slug);
}
