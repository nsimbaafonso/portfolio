"use client";

import LinkButton from "@/components/ui/LinkButton";

export default function Sobre() {
  return (
    <section id="sobre-mim" className="bg-background py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Cabeçalho */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Sobre mim
          </h2>
        </div>

        {/* Conteúdo */}
        <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-2">
          <div>
            <h3 className="text-2xl font-semibold leading-snug text-foreground sm:text-3xl">
              Transformo ideias em soluções digitais funcionais.
            </h3>

            <p className="mt-6 text-sm leading-8 text-muted sm:text-base">
              Sou Nsimba Afonso, desenvolvedor web com interesse na criação de
              websites e aplicações que resolvem problemas reais. Gosto de
              transformar ideias em projetos funcionais, desde a estrutura e o
              desenvolvimento até à experiência do utilizador.
            </p>

            <p className="mt-4 text-sm leading-8 text-muted sm:text-base">
              Ao longo da minha jornada, tenho desenvolvido competências em
              tecnologias como PHP, Laravel, JavaScript, React e Next.js.
              Procuro melhorar continuamente, aprender novas tecnologias e
              desenvolver soluções cada vez melhores.
            </p>

            <div className="mt-8">
              <LinkButton href="/#contato" variant="primary">
                Vamos conversar
              </LinkButton>
            </div>
          </div>

          {/* Informações */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="group flex flex-col items-center rounded-xl border border-white/10 bg-surface p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-primary/50">
              <i className="fas fa-code text-2xl text-primary transition-transform duration-300 group-hover:scale-110"></i>
              <h4 className="mt-5 font-semibold text-foreground">
                Desenvolvimento Web
              </h4>
              <p className="mt-2 text-sm leading-7 text-muted">
                Criação de websites e aplicações web.
              </p>
            </div>

            <div className="group flex flex-col items-center rounded-xl border border-white/10 bg-surface p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-primary/50">
              <i className="fas fa-lightbulb text-2xl text-primary transition-transform duration-300 group-hover:scale-110"></i>
              <h4 className="mt-5 font-semibold text-foreground">
                Resolução de Problemas
              </h4>
              <p className="mt-2 text-sm leading-7 text-muted">
                Desenvolvimento de soluções para necessidades reais.
              </p>
            </div>

            <div className="group flex flex-col items-center rounded-xl border border-white/10 bg-surface p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-primary/50">
              <i className="fas fa-graduation-cap text-2xl text-primary transition-transform duration-300 group-hover:scale-110"></i>
              <h4 className="mt-5 font-semibold text-foreground">
                Aprendizagem Contínua
              </h4>
              <p className="mt-2 text-sm leading-7 text-muted">
                Evolução constante das minhas competências técnicas.
              </p>
            </div>

            <div className="group flex flex-col items-center rounded-xl border border-white/10 bg-surface p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-primary/50">
              <i className="fas fa-laptop-code text-2xl text-primary transition-transform duration-300 group-hover:scale-110"></i>
              <h4 className="mt-5 font-semibold text-foreground">
                Novas Tecnologias
              </h4>
              <p className="mt-2 text-sm leading-7 text-muted">
                Exploração de ferramentas e tecnologias modernas.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
