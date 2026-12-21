import type { ReactNode } from "react";

// "**강조**" 표시가 들어간 문장을 <mark class="hl">(볼드 + 웜골드 하이라이트)로 렌더한다.
// 문장을 data/story.ts 한 곳에서 관리하면서 강조 위치만 바꿀 수 있다.
export function Rich({ text }: { text: string }): ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((p, i) =>
        p.length > 4 && p.startsWith("**") && p.endsWith("**") ? (
          <mark key={i} className="hl">
            {p.slice(2, -2)}
          </mark>
        ) : (
          p
        )
      )}
    </>
  );
}
