import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";

export const instant = false;

export async function generateMetadata({ params }) {
  const { locale } = await params;

  const t = await getTranslations({
    locale,
    namespace: "NotFound",
  });

  return {
    title: t("seoTitle"),
    description: t("seoDescription"),
    robots: {
      index: false,
      follow: true,
    },
  };
}

export default function NotFoundRoute() {
  notFound();
}
