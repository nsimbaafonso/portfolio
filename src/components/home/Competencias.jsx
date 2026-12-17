"use client";

const skills = [
  {
    category: "Frontend",
    technologies: [
      { name: "HTML5", icon: "fab fa-html5" },
      { name: "CSS3", icon: "fab fa-css3-alt" },
      { name: "JavaScript", icon: "fab fa-js" },
      { name: "React", icon: "fab fa-react" },
      { name: "Next.js", icon: null },
      { name: "Bootstrap", icon: "fab fa-bootstrap" },
      { name: "Tailwind CSS", icon: null },
    ],
  },
  {
    category: "Backend e Base de Dados",
    technologies: [
      { name: "PHP", icon: "fab fa-php" },
      { name: "Laravel", icon: "fab fa-laravel" },
      { name: "MySQL", icon: "fas fa-database" },
      { name: "APIs", icon: "fas fa-plug" },
    ],
  },
  {
    category: "Inteligência Artificial",
    technologies: [
      { name: "ChatGPT", icon: null },
      { name: "Claude", icon: null },
      { name: "Gemini", icon: null },
      { name: "GitHub Copilot", icon: "fab fa-github" },
      { name: "IA Generativa", icon: "fas fa-brain" },
    ],
  },
  {
    category: "Ferramentas",
    technologies: [
      { name: "Git", icon: "fab fa-git-alt" },
      { name: "GitHub", icon: "fab fa-github" },
      { name: "GitHub Desktop", icon: "fab fa-github" },
      { name: "Figma", icon: "fab fa-figma" },
      { name: "VS Code", icon: "fas fa-code" },
    ],
  },
  {
    category: "Outras Competências",
    technologies: [
      { name: "Redes de Computadores", icon: "fas fa-network-wired" },
      { name: "Suporte Técnico Informático", icon: "fas fa-headset" },
      { name: "Windows Server", icon: "fab fa-windows" },
      { name: "Virtualização", icon: "fas fa-server" },
      { name: "Manutenção de Computadores", icon: "fas fa-desktop" },
    ],
  },
];

export default function Competencias() {
  return (
    <section id="competencias" className="bg-background py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Cabeçalho */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Competências
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">
            Tecnologias, ferramentas e conhecimentos que utilizo no
            desenvolvimento de soluções digitais e na área de informática.
          </p>
        </div>

        {/* Grupos de competências */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {skills.map((group) => (
            <div
              key={group.category}
              className="group rounded-xl border border-white/10 bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50"
            >
              <h3 className="mb-6 text-lg font-semibold text-foreground transition-colors duration-300 group-hover:text-primary">
                {group.category}
              </h3>

              <div className="flex flex-wrap gap-3">
                {group.technologies.map((technology) => (
                  <div
                    key={technology.name}
                    className="flex items-center gap-3 rounded-lg border border-white/10 bg-background px-4 py-3 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50"
                  >
                    {technology.icon ? (
                      <i
                        className={`${technology.icon} text-lg text-muted transition-colors duration-300 hover:text-primary`}
                      ></i>
                    ) : (
                      <span className="text-xs font-bold text-muted">
                        {technology.name === "Next.js"
                          ? "N"
                          : technology.name === "Tailwind CSS"
                            ? "TW"
                            : "AI"}
                      </span>
                    )}

                    <span className="text-sm font-medium text-foreground">
                      {technology.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
