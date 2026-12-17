"use client";

import { useTranslations } from "next-intl";
import LinkButton from "@/components/ui/LinkButton";

export default function Sobre() {
  const t = useTranslations("About");

  const features = [
    {
      icon: "fas fa-code",
      title: t("features.web.title"),
      description: t("features.web.description"),
    },
    {
      icon: "fas fa-lightbulb",
      title: t("features.problems.title"),
      description: t("features.problems.description"),
    },
    {
      icon: "fas fa-graduation-cap",
      title: t("features.learning.title"),
      description: t("features.learning.description"),
    },
    {
      icon: "fas fa-laptop-code",
      title: t("features.technology.title"),
      description: t("features.technology.description"),
    },
  ];

  return (
    <section id="sobre-mim" className="bg-background py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Cabeçalho */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t("title")}
          </h2>
        </div>

        {/* Conteúdo */}
        <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-2">
          <div>
            <h3 className="text-2xl font-semibold leading-snug text-foreground sm:text-3xl">
              {t("subtitle")}
            </h3>

            <p className="mt-6 text-sm leading-8 text-muted sm:text-base">
              {t("paragraph1")}
            </p>

            <p className="mt-4 text-sm leading-8 text-muted sm:text-base">
              {t("paragraph2")}
            </p>

            <div className="mt-8">
              <LinkButton href="/#contato" variant="primary">
                {t("button")}
              </LinkButton>
            </div>
          </div>

          {/* Informações */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group flex flex-col items-center rounded-xl border border-white/10 bg-surface p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-primary/50"
              >
                <i className={`${feature.icon} text-2xl text-primary transition-transform duration-300 group-hover:scale-110`}></i>

                <h4 className="mt-5 font-semibold text-foreground">
                  {feature.title}
                </h4>

                <p className="mt-2 text-sm leading-7 text-muted">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
