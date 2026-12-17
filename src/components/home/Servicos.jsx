"use client";

import LinkButton from "@/components/ui/LinkButton";

const services = [
  {
    icon: "fas fa-globe",
    title: "Desenvolvimento de Websites",
    description:
      "Criação de websites modernos, responsivos e profissionais para empresas, negócios e marcas pessoais.",
  },
  {
    icon: "fas fa-laptop-code",
    title: "Aplicações Web",
    description:
      "Desenvolvimento de aplicações web funcionais e dinâmicas, adaptadas às necessidades de cada projeto.",
  },
  {
    icon: "fas fa-server",
    title: "Sistemas de Gestão",
    description:
      "Criação de sistemas para gerir informações, clientes, atividades e processos empresariais.",
  },
  {
    icon: "fas fa-tools",
    title: "Manutenção e Suporte Técnico",
    description:
      "Assistência técnica, manutenção de computadores e resolução de problemas informáticos.",
  },
];

export default function Servicos() {
  return (
    <section id="servicos" className="bg-background py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Cabeçalho */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Serviços
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">
            Soluções tecnológicas para ajudar empresas e pessoas a desenvolverem
            as suas ideias e melhorarem os seus processos.
          </p>
        </div>

        {/* Lista de serviços */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <div
              key={service.title}
              className="group flex flex-col items-center rounded-xl border border-white/10 bg-surface p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-primary/50"
            >
              <i
                className={`${service.icon} text-3xl text-primary transition-transform duration-300 group-hover:scale-110`}
              ></i>

              <h3 className="mt-6 text-lg font-semibold text-foreground transition-colors duration-300 group-hover:text-primary">
                {service.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-muted">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Chamada para ação */}
        <div className="mt-12 text-center">
          <LinkButton href="/#contato" variant="primary">
            Solicitar um serviço
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
