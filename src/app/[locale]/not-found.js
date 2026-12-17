import Image from "next/image";
import { getTranslations } from "next-intl/server";
import LinkButton from "@/components/ui/LinkButton";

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

export default async function NotFound() {
  const t = await getTranslations("NotFound");

  return (
    <section className="flex items-center justify-center bg-background px-5 pb-10 pt-28 sm:pt-32">
      <div className="flex w-full max-w-lg flex-col items-center text-center">
        <div className="relative w-full max-w-40 sm:max-w-47.5">
          <Image
            src="/img/404.png"
            alt={t("imageAlt")}
            width={600}
            height={400}
            priority
            className="h-auto w-full object-contain"
          />
        </div>

        <h1 className="mt-5 text-2xl font-bold text-foreground sm:text-3xl md:text-4xl">
          {t("title")}
        </h1>

        <p className="mt-3 max-w-sm text-xs leading-6 text-muted sm:text-sm sm:leading-7">
          {t("description")}
        </p>

        <div className="mt-6">
          <LinkButton href="/" variant="primary" size="md">
            {t("button")}
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
