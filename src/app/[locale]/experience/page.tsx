import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import SectionPage from "@/components/sections/SectionPage";
import { PAGES } from "@/content/profile";
import { buildAlternates, localizedUrl } from "@/config/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const l = locale === "es" ? "es" : "en";
  const p = PAGES.experience;
  const title = `${p.eyebrow[l]} — Armando Roque`;
  return {
    title,
    description: p.lede[l],
    alternates: buildAlternates(locale, "/experience"),
    openGraph: { title, description: p.lede[l], url: localizedUrl(locale, "/experience") },
  };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <SectionPage section="experience" locale={locale} />;
}
