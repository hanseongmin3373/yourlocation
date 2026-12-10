import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LandingArticle from "@/components/LandingArticle";
import { buildMetadata } from "@/lib/seo";
import { LANDING_ISPS, getIsp } from "@/lib/landing/isps";

export const dynamicParams = false;

export function generateStaticParams() {
  return LANDING_ISPS.map((e) => ({ carrier: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ carrier: string }>;
}): Promise<Metadata> {
  const { carrier } = await params;
  const entry = getIsp(carrier);
  if (!entry) return {};
  return buildMetadata({
    title: entry.metaTitle,
    absoluteTitle: true,
    description: entry.metaDescription,
    path: `/isp/${carrier}`,
    keywords: entry.keywords,
    type: "article",
    modifiedTime: entry.updated,
  });
}

export default async function IspLandingPage({
  params,
}: {
  params: Promise<{ carrier: string }>;
}) {
  const { carrier } = await params;
  const entry = getIsp(carrier);
  if (!entry) notFound();

  const path = `/isp/${carrier}`;
  const breadcrumb = [
    { name: "홈", path: "/" },
    { name: "ISP 조회", path: "/isp" },
    { name: entry.breadcrumbLabel, path },
  ];

  return <LandingArticle entry={entry} breadcrumb={breadcrumb} path={path} />;
}
