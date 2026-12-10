import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LandingArticle from "@/components/LandingArticle";
import { buildMetadata } from "@/lib/seo";
import { LANDING_USE_CASES, getUseCase } from "@/lib/landing/use-cases";

export const dynamicParams = false;

export function generateStaticParams() {
  return LANDING_USE_CASES.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = getUseCase(slug);
  if (!entry) return {};
  return buildMetadata({
    title: entry.metaTitle,
    absoluteTitle: true,
    description: entry.metaDescription,
    path: `/ip-location/${slug}`,
    keywords: entry.keywords,
    type: "article",
    modifiedTime: entry.updated,
  });
}

export default async function UseCaseLandingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getUseCase(slug);
  if (!entry) notFound();

  const path = `/ip-location/${slug}`;
  const breadcrumb = [
    { name: "홈", path: "/" },
    { name: "IP 위치 가이드", path: "/ip-location" },
    { name: entry.breadcrumbLabel, path },
  ];

  return <LandingArticle entry={entry} breadcrumb={breadcrumb} path={path} />;
}
