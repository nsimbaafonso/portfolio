"use client";

const experiences = [
  {
    company: "Hossidev",
    role: "Desenvolvedor Front-end",
    period: "Abril de 2026 – Presente",
    duration: "9 meses",
    location: "Presencial",
    description: [
      "Desenvolvimento de interfaces e funcionalidades web.",
      "Prestação de suporte técnico informático.",
    ],
    current: true,
  },
  {
    company: "N.WAYAMI",
    role: "Desenvolvedor Front-end",
    period: "Outubro de 2025 – Abril de 2026",
    duration: "7 meses",
    location: "Presencial",
    description: [
      "Desenvolvimento web.",
      "Criação de sites empresariais.",
      "Suporte técnico.",
      "Integrações e otimizações.",
    ],
  },
  {
    company: "CFP Mundo da Tecnologia",
    role: "Desenvolvedor Full Stack (Estagiário)",
    period: "Março de 2025 – Junho de 2025",
    duration: "4 meses",
    location: "Luanda, Angola",
    description: [],
  },
  {
    company: "Autônomo",
    role: "Orientador Técnico de Projeto Final de Curso",
    period: "Junho de 2022 – Julho de 2022",
    duration: "2 meses",
    location: "Instituto Médio Politécnico Alda Lara",
    description: [
      "Orientação de alunos do ensino médio técnico no desenvolvimento de um projeto prático de redes.",
      "Simulação de uma rede LAN corporativa utilizando VirtualBox e múltiplas máquinas virtuais.",
      "Ensino de conceitos de infraestrutura de rede, DHCP, DNS e segurança básica.",
      "Acompanhamento do trabalho em equipa, organização de tarefas e documentação técnica.",
    ],
  },
];

export default function Experiencia() {
  return (
    <section id="experiencia" className="bg-background py-24">
      <div className="mx-auto max-w-4xl px-6">
        {/* Cabeçalho */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Experiência
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">
            A minha trajetória profissional e as experiências que contribuíram
            para o desenvolvimento das minhas competências.
          </p>
        </div>

        {/* Linha cronológica */}
        <div className="relative">
          <div className="absolute bottom-0 left-[9px] top-2 hidden w-px bg-white/10 sm:block"></div>

          <div className="space-y-8">
            {experiences.map((experience) => (
              <div key={experience.company} className="relative pl-0 sm:pl-10">
                {/* Marcador */}
                <div
                  className={`absolute left-0 top-7 hidden h-5 w-5 rounded-full border-4 border-background sm:block ${
                    experience.current ? "bg-primary" : "bg-muted"
                  }`}
                ></div>

                {/* Card */}
                <article className="group rounded-xl border border-white/10 bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground transition-colors duration-300 group-hover:text-primary">
                        {experience.role}
                      </h3>

                      <p className="mt-1 font-medium text-primary">
                        {experience.company}
                      </p>
                    </div>

                    {experience.current && (
                      <span className="w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                        Atual
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted">
                    <span>
                      <i className="far fa-calendar mr-2"></i>
                      {experience.period}
                    </span>

                    <span>
                      <i className="far fa-clock mr-2"></i>
                      {experience.duration}
                    </span>

                    <span>
                      <i className="fas fa-map-marker-alt mr-2"></i>
                      {experience.location}
                    </span>
                  </div>

                  {experience.description.length > 0 && (
                    <ul className="mt-5 space-y-3 border-t border-white/10 pt-5">
                      {experience.description.map((item) => (
                        <li
                          key={item}
                          className="flex gap-3 text-sm leading-7 text-muted"
                        >
                          <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"></span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
