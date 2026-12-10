import Link from "next/link";
import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";
import type { LandingEntry } from "@/lib/landing/types";
import {
  breadcrumbLd,
  faqPageLd,
  articleLd,
  jsonLdScript,
  type BreadcrumbItem,
} from "@/lib/structured-data";

interface LandingArticleProps {
  entry: LandingEntry;
  /** breadcrumb 경로 (마지막 항목이 현재 페이지) */
  breadcrumb: BreadcrumbItem[];
  /** 현재 페이지 경로 (Article 구조화데이터용) */
  path: string;
}

/**
 * 랜딩 콘텐츠 렌더러 (서버 컴포넌트).
 * breadcrumb·본문·FAQ·내부링크와 JSON-LD(BreadcrumbList·FAQPage·Article)를 한 번에 출력.
 */
export default function LandingArticle({
  entry,
  breadcrumb,
  path,
}: LandingArticleProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Header />

      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
        {/* breadcrumb */}
        <nav aria-label="경로" className="text-xs text-slate-500">
          <ol className="flex flex-wrap items-center gap-1">
            {breadcrumb.map((b, i) => (
              <li key={b.path} className="flex items-center gap-1">
                {i < breadcrumb.length - 1 ? (
                  <Link href={b.path} className="hover:text-slate-700">
                    {b.name}
                  </Link>
                ) : (
                  <span className="text-slate-700">{b.name}</span>
                )}
                {i < breadcrumb.length - 1 && <span aria-hidden>›</span>}
              </li>
            ))}
          </ol>
        </nav>

        <header className="mt-4 border-b border-slate-200 pb-6">
          <h1 className="text-2xl font-bold leading-snug text-slate-900 sm:text-3xl">
            {entry.h1}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            {entry.lede}
          </p>
        </header>

        {/* 도구 CTA */}
        <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4">
          <p className="text-sm font-semibold text-emerald-900">
            IP 주소로 위치·통신사를 바로 확인해 보세요
          </p>
          <Link
            href="/"
            className="mt-3 inline-flex items-center rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700"
          >
            IP 위치 조회하기 →
          </Link>
        </div>

        <article className="mt-8 space-y-8 text-[15px] leading-relaxed text-slate-700">
          {entry.sections.map((s) => (
            <section key={s.h2}>
              <h2 className="text-lg font-bold text-slate-900">{s.h2}</h2>
              {s.paragraphs.map((p, i) => (
                <p key={i} className="mt-3">
                  {p}
                </p>
              ))}
              {s.bullets && (
                <ul className="mt-3 list-disc space-y-1.5 pl-5">
                  {s.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {/* FAQ */}
          {entry.faq.length > 0 && (
            <section>
              <h2 className="text-lg font-bold text-slate-900">자주 묻는 질문</h2>
              <dl className="mt-3 space-y-4">
                {entry.faq.map((f) => (
                  <div
                    key={f.q}
                    className="rounded-xl border border-slate-200 bg-white px-4 py-3"
                  >
                    <dt className="font-semibold text-slate-900">{f.q}</dt>
                    <dd className="mt-1.5 text-slate-600">{f.a}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
        </article>

        {/* 관련 페이지 내부링크 */}
        {entry.related && entry.related.length > 0 && (
          <nav
            aria-label="관련 페이지"
            className="mt-10 border-t border-slate-200 pt-6"
          >
            <h2 className="text-sm font-bold text-slate-900">관련 페이지</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {entry.related.map((r) => (
                <li key={r.href}>
                  <Link
                    href={r.href}
                    className="inline-block rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-emerald-700 transition hover:border-emerald-300 hover:bg-emerald-50"
                  >
                    {r.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </main>

      <SiteFooter />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            breadcrumbLd(breadcrumb),
            faqPageLd(entry.faq),
            articleLd({
              headline: entry.h1,
              description: entry.metaDescription,
              path,
              datePublished: entry.updated,
            }),
          ),
        }}
      />
    </div>
  );
}
