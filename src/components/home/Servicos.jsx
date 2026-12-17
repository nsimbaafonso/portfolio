"use client";

import { useTranslations } from "next-intl";
import LinkButton from "@/components/ui/LinkButton";

const services = [
  {
    icon: "fas fa-globe",
    key: "websites",
  },
  {
    icon: "fas fa-laptop-code",
    key: "applications",
  },
  {
    icon: "fas fa-server",
    key: "management",
  },
  {
    icon: "fas fa-tools",
    key: "technicalSupport",
  },
];

export default function Servicos() {
  const t = useTranslations("Services");

  return (
    <section id="servicos" className="bg-background py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Cabeçalho */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t("title")}
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">
            {t("description")}
          </p>
        </div>

        {/* Lista de serviços */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <div
              key={service.key}
              className="group flex flex-col items-center rounded-xl border border-white/10 bg-surface p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-primary/50"
            >
              <i
                className={`${service.icon} text-3xl text-primary transition-transform duration-300 group-hover:scale-110`}
              ></i>

              <h3 className="mt-6 text-lg font-semibold text-foreground transition-colors duration-300 group-hover:text-primary">
                {t(`items.${service.key}.title`)}
              </h3>

              <p className="mt-3 text-sm leading-7 text-muted">
                {t(`items.${service.key}.description`)}
              </p>
            </div>
          ))}
        </div>

        {/* Chamada para ação */}
        <div className="mt-12 text-center">
          <LinkButton href="/#contato" variant="primary">
            {t("button")}
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
