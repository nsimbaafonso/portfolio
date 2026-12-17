"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import LinkButton from "@/components/ui/LinkButton";

export default function Hero() {
  const t = useTranslations("Hero");

  return (
    <section className="relative overflow-hidden bg-background">
      <div className="mx-auto grid min-h-screen max-w-7xl grid-cols-1 items-center gap-12 px-6 py-24 md:grid-cols-2">

        {/* Conteúdo */}
        <div className="relative z-10">
          <h1 className="max-w-xl text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl">
            {t("greeting")}{" "}
            <span className="typing-animation text-primary"></span>
          </h1>

          <h2 className="mt-5 text-lg font-semibold text-foreground sm:text-xl md:text-2xl">
            {t("subtitle")}
          </h2>

          <p className="mt-6 max-w-lg text-sm leading-7 text-muted sm:text-base sm:leading-8">
            {t("description")}
          </p>

          {/* Botões */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <LinkButton href="/#projetos" variant="primary" size="md">
              {t("projectsButton")}
            </LinkButton>

            <LinkButton href="/#contato" variant="outline" size="md">
              {t("contactButton")}
            </LinkButton>
          </div>

          {/* Tecnologias */}
          <div className="mt-12">
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted">
              {t("technologies")}
            </p>

            <div className="flex flex-wrap items-center gap-5 text-muted">
              <i className="fab fa-html5 text-2xl transition-colors hover:text-primary" title="HTML5"></i>
              <i className="fab fa-css3-alt text-2xl transition-colors hover:text-primary" title="CSS3"></i>
              <i className="fab fa-js text-2xl transition-colors hover:text-primary" title="JavaScript"></i>
              <i className="fab fa-php text-2xl transition-colors hover:text-primary" title="PHP"></i>
              <i className="fas fa-database text-2xl transition-colors hover:text-primary" title="MySQL"></i>
              <i className="fab fa-react text-2xl transition-colors hover:text-primary" title="React"></i>
              <i className="fab fa-laravel text-2xl transition-colors hover:text-primary" title="Laravel"></i>

              <span title="Next.js" className="text-sm font-bold transition-colors hover:text-primary">
                Next.js
              </span>
            </div>
          </div>
        </div>

        {/* Fotografia circular */}
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute inset-0 rounded-full bg-primary/10 blur-[100px]"></div>

          <div className="relative mx-auto aspect-square w-full max-w-105 overflow-hidden rounded-full border border-white/10 bg-surface">
            <Image
              src="/img/me.png"
              alt={t("imageAlt")}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 420px"
              className="object-cover object-center transition-transform duration-700 ease-in-out hover:scale-110"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
