"use client";

import { useEffect, useState } from "react";
import { EyeIcon } from "lucide-react";
import { recordView } from "../api/incrementView";

export default function ViewCounter({ slug }: { slug: string }) {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let ignore = false;

    recordView(slug)
      .then((total) => {
        if (!ignore && total !== null) setCount(total);
      })
      .catch(() => {
        // 조회수는 부가 정보라 실패해도 글 읽기를 막지 않는다
      });

    return () => {
      ignore = true;
    };
  }, [slug]);

  return (
    <span className="flex items-center gap-1 text-sm text-muted-foreground">
      <EyeIcon className="size-3.5" />
      {/* 값이 오기 전에도 자리를 잡아 두어 레이아웃이 밀리지 않게 한다 */}
      <span className="min-w-[2ch] tabular-nums" aria-label="조회수">
        {count === null ? "-" : count.toLocaleString()}
      </span>
    </span>
  );
}
