import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbLd, jsonLdScript } from "@/lib/structured-data";
import { LANDING_USE_CASES } from "@/lib/landing/use-cases";
import { LANDING_ISPS } from "@/lib/landing/isps";

export const metadata: Metadata = buildMetadata({
  title: "IP 위치 가이드 — 조회 방법·정확도·통신사별 안내",
  absoluteTitle: true,
  description:
    "IP 주소로 위치를 조회하는 방법과 정확도, 토렌트·고소장·VPN·모바일 IP, 통신사(KT·SK브로드밴드·LG유플러스·SKT)별 안내를 모았습니다.",
  path: "/ip-location",
  keywords: ["IP 위치 가이드", "IP 위치 조회 방법", "IP 주소 위치", "IP 조회 정확도"],
});

function Card({
  href,
  title,
  desc,
}: {
  href: string;
  title: string;
  desc: string;
}) {
  return (
    <li>
      <Link
        href={href}
        className="block h-full rounded-2xl border border-slate-200 bg-white px-5 py-4 transition hover:border-emerald-300 hover:shadow-sm"
      >
        <h3 className="font-bold text-slate-900">{title}</h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-slate-600">{desc}</p>
      </Link>
    </li>
  );
}

export default function IpLocationHubPage() {
  const breadcrumb = [
    { name: "홈", path: "/" },
    { name: "IP 위치 가이드", path: "/ip-location" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Header />

      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
        <nav aria-label="경로" className="text-xs text-slate-500">
          <Link href="/" className="hover:text-slate-700">
            홈
          </Link>
          <span aria-hidden> › </span>
          <span className="text-slate-700">IP 위치 가이드</span>
        </nav>

        <header className="mt-4 border-b border-slate-200 pb-6">
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            IP 위치 가이드
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            IP 주소로 위치를 조회하는 방법과 정확도, 용도별·통신사별 안내를
            모았습니다. 어디까지 신뢰할 수 있고 무엇은 추정인지 함께 정리했습니다.
          </p>
          <Link
            href="/"
            className="mt-4 inline-flex items-center rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700"
          >
            IP 위치 조회하기 →
          </Link>
        </header>

        <section className="mt-8">
          <h2 className="text-lg font-bold text-slate-900">용도·정보</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {LANDING_USE_CASES.map((e) => (
              <Card
                key={e.slug}
                href={`/ip-location/${e.slug}`}
                title={e.breadcrumbLabel}
                desc={e.lede}
              />
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="text-lg font-bold text-slate-900">통신사별 조회</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {LANDING_ISPS.map((e) => (
              <Card
                key={e.slug}
                href={`/isp/${e.slug}`}
                title={e.breadcrumbLabel}
                desc={e.lede}
              />
            ))}
          </ul>
        </section>
      </main>

      <SiteFooter />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(breadcrumbLd(breadcrumb)),
        }}
      />
    </div>
  );
}
