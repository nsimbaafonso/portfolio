"use client";

const contacts = [
  {
    icon: "fab fa-whatsapp",
    label: "WhatsApp",
    value: "+244 974 636 955",
    href: "https://wa.me/244974636955?text=Ol%C3%A1%2C%20Afonso!%20Encontrei%20o%20teu%20portf%C3%B3lio%20e%20gostaria%20de%20falar%20contigo%20sobre%20um%20poss%C3%ADvel%20projeto%20ou%20servi%C3%A7o.",
    external: true,
  },
  {
    icon: "fas fa-envelope",
    label: "Email",
    value: "nsimbaafonso0@gmail.com",
    href: "mailto:nsimbaafonso0@gmail.com",
  },
  {
    icon: "fab fa-linkedin-in",
    label: "LinkedIn",
    value: "Meu perfil profissional",
    href: "https://linkedin.com/in/nsimba-afonso",
    external: true,
  },
  {
    icon: "fab fa-github",
    label: "GitHub",
    value: "Meus projetos e repositórios",
    href: "https://github.com/nsimbaafonso",
    external: true,
  },
];

export default function Contato() {
  return (
    <section id="contato" className="bg-background py-24">
      <div className="mx-auto max-w-5xl px-6">
        {/* Cabeçalho */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Vamos conversar?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">
            Tens um projeto em mente, uma oportunidade profissional ou
            simplesmente queres trocar ideias? Entra em contacto comigo.
          </p>
        </div>

        {/* Contactos */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {contacts.map((contact) => (
            <a
              key={contact.label}
              href={contact.href}
              target={contact.external ? "_blank" : undefined}
              rel={contact.external ? "noopener noreferrer" : undefined}
              className="group flex items-center gap-5 rounded-xl border border-white/10 bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                <i className={`${contact.icon} text-xl`}></i>
              </div>

              <div>
                <h3 className="font-semibold text-foreground transition-colors duration-300 group-hover:text-primary">
                  {contact.label}
                </h3>

                <p className="mt-1 text-sm text-muted">{contact.value}</p>
              </div>
            </a>
          ))}
        </div>

        {/* Localização */}
        <div className="mt-8 flex flex-col items-center justify-center gap-3 text-center text-sm text-muted">
          <i className="fas fa-map-marker-alt text-primary"></i>
          <span>Luanda, Angola</span>
        </div>
      </div>
    </section>
  );
}
