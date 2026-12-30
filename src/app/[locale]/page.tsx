import { setRequestLocale } from "next-intl/server";
import BentoHome from "@/components/home/BentoHome";
import ClarityPage from "@/components/analytics/ClarityPage";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <ClarityPage tags={{ page_type: "home" }} />
      <BentoHome />
    </>
  );
}
