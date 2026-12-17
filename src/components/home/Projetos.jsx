"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import LinkButton from "@/components/ui/LinkButton";

const projects = [
  {
    key: "imotec",
    title: "Imotec",
    image: "/img/imotec.jpg",
    technologies: ["Next.js", "Tailwind CSS", "Swiper"],
    demo: "https://imotec-mu.vercel.app/",
    github: "",
  },
  {
    key: "mesaAngola",
    title: "Mesa Angola",
    image: "/img/mesa-angola.jpg",
    technologies: ["Next.js", "Tailwind CSS"],
    demo: "https://mesa-angola.vercel.app/",
    github: "",
  },
  {
    key: "contamais",
    title: "ContaMais",
    image: "/img/contamais.jpg",
    technologies: ["PHP", "Bootstrap"],
    demo: "https://contamais.kesug.com/",
    github: "",
  },
];

export default function Projetos() {
  const t = useTranslations("Projects");

  return (
    <section id="projetos" className="bg-background py-24">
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

        {/* Lista de projetos */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.key}
              className="group overflow-hidden rounded-xl border border-white/10 bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-primary/50"
            >
              {/* Imagem */}
              <div className="relative aspect-video overflow-hidden bg-background">
                <Image
                  src={project.image}
                  alt={t(`items.${project.key}.imageAlt`, {
                    title: project.title,
                  })}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Conteúdo */}
              <div className="p-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                  {t(`items.${project.key}.category`)}
                </span>

                <h3 className="mt-3 text-xl font-semibold text-foreground transition-colors duration-300 group-hover:text-primary">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted">
                  {t(`items.${project.key}.description`)}
                </p>

                {/* Tecnologias */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-md border border-white/10 bg-background px-3 py-1.5 text-xs font-medium text-muted"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-white/10 pt-5">
                  <LinkButton
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    size="sm"
                  >
                    {t("viewProject")}
                  </LinkButton>

                  {project.github && (
                    <Link
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-muted transition-colors hover:text-primary"
                    >
                      {t("sourceCode")}
                    </Link>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
