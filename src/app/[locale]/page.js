import { getTranslations } from "next-intl/server";

import Hero from "@/components/home/Hero";
import Sobre from "@/components/home/Sobre";
import Competencias from "@/components/home/Competencias";
import Servicos from "@/components/home/Servicos";
import Projetos from "@/components/home/Projetos";
import Experiencia from "@/components/home/Experiencia";
import Contato from "@/components/home/Contato";

// SEO por idioma
export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });

  const localeCodes = {
    pt: "pt_AO",
    en: "en_US",
    fr: "fr_FR",
  };

  return {
    title: t("title"),
    description: t("description"),

    alternates: {
      canonical: `/${locale}`,
      languages: {
        pt: "/pt",
        en: "/en",
        fr: "/fr",
      },
    },

    keywords: t.raw("keywords"),

    authors: [{ name: "Nsimba Afonso" }],
    creator: "Nsimba Afonso",

    openGraph: {
      type: "website",
      locale: localeCodes[locale],
      title: t("title"),
      description: t("ogDescription"),
      siteName: "Nsimba Afonso",
      images: [
        {
          url: "/img/og-image.jpg",
          width: 1200,
          height: 630,
          alt: "Nsimba Afonso",
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("twitterDescription"),
      images: ["/img/og-image.jpg"],
    },

    robots: {
      index: true,
      follow: true,
    },
  };
}

export default function Home() {
  return (
    <>
      <Hero />
      <Sobre />
      <Competencias />
      <Servicos />
      <Projetos />
      <Experiencia />
      <Contato />
    </>
  );
}
