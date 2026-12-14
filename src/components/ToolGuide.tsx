import Link from "next/link";
import type { FaqItem } from "@/lib/structured-data";
import { faqPageLd } from "@/lib/structured-data";

export interface ToolGuideContent {
  sections: { h2: string; paragraphs: string[]; bullets?: string[] }[];
  faq: FaqItem[];
  related: { label: string; href: string }[];
}

/**
 * 도구 페이지(DNS·Ping·ISP) 하단 설명 — 서버 렌더링.
 * 도구 화면은 브라우저에서 그려지므로, 검색엔진이 읽을 본문·FAQ를 여기서 제공한다.
 */
export default function ToolGuide({ sections, faq, related }: ToolGuideContent) {
  return (
    <article className="mt-10 space-y-6 border-t border-slate-200 pt-8 text-sm leading-relaxed text-slate-600">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageLd(faq)) }}
      />
      {sections.map((s) => (
        <section key={s.h2}>
          <h2 className="text-base font-bold text-slate-900">{s.h2}</h2>
          {s.paragraphs.map((p) => (
            <p key={p} className="mt-2">
              {p}
            </p>
          ))}
          {s.bullets && (
            <ul className="mt-2 list-disc space-y-1 pl-5">
              {s.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
      <section>
        <h2 className="text-base font-bold text-slate-900">자주 묻는 질문</h2>
        <dl className="mt-2 space-y-3">
          {faq.map((f) => (
            <div key={f.q}>
              <dt className="font-semibold text-slate-800">{f.q}</dt>
              <dd className="mt-1">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>
      <nav aria-label="관련 가이드" className="flex flex-wrap gap-x-4 gap-y-1">
        {related.map((r) => (
          <Link key={r.href} href={r.href} className="text-blue-700 hover:underline">
            {r.label}
          </Link>
        ))}
      </nav>
    </article>
  );
}
