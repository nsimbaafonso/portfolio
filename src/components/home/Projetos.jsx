"use client";

import Image from "next/image";
import Link from "next/link";
import LinkButton from "@/components/ui/LinkButton";

const projects = [
  {
    title: "Imotec",
    category: "Website Institucional",
    description:
      "Website institucional para uma empresa do setor da construção civil, com apresentação de serviços, projetos e informações da empresa.",
    image: "/img/imotec.jpg",
    technologies: ["Next.js", "Tailwind CSS", "Swiper"],
    demo: "https://imotec-mu.vercel.app/",
    github: "",
  },
  {
    title: "Mesa Angola",
    category: "Website",
    description:
      "Plataforma digital desenvolvida para apresentar informações e facilitar o acesso aos serviços da Mesa Angola.",
    image: "/img/mesa-angola.jpg",
    technologies: ["Next.js", "Tailwind CSS"],
    demo: "https://mesa-angola.vercel.app/",
    github: "",
  },
  {
    title: "ContaMais",
    category: "Website Institucional",
    description:
      "Website institucional para uma empresa de contabilidade, com apresentação dos serviços e canais de contacto.",
    image: "/img/contamais.jpg",
    technologies: ["PHP", "Bootstrap"],
    demo: "https://contamais.kesug.com/",
    github: "",
  },
];

export default function Projetos() {
  return (
    <section id="projetos" className="bg-background py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Cabeçalho */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Projetos
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">
            Alguns dos projetos que desenvolvi, aplicando conhecimentos e
            tecnologias na criação de soluções digitais.
          </p>
        </div>

        {/* Lista de projetos */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group overflow-hidden rounded-xl border border-white/10 bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-primary/50"
            >
              {/* Imagem */}
              <div className="relative aspect-video overflow-hidden bg-background">
                <Image
                  src={project.image}
                  alt={`Imagem do projeto ${project.title}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Conteúdo */}
              <div className="p-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                  {project.category}
                </span>

                <h3 className="mt-3 text-xl font-semibold text-foreground transition-colors duration-300 group-hover:text-primary">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted">
                  {project.description}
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
                    Ver projeto
                  </LinkButton>

                  {project.github && (
                    <Link
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-muted transition-colors hover:text-primary"
                    >
                      Código-fonte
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
