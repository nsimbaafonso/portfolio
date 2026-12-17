"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/nsimbaafonso",
    icon: "fab fa-github",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/nsimba-afonso",
    icon: "fab fa-linkedin-in",
  },
  {
    label: "Instagram",
    href: "https://instagram.com/nsimbaafonso",
    icon: "fab fa-instagram",
  },
];

export default function Footer() {
  const [year, setYear] = useState(null);
  const t = useTranslations("Footer");

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const navigation = [
    { label: t("home"), href: "/" },
    { label: t("about"), href: "/#sobre-mim" },
    { label: t("projects"), href: "/#projetos" },
    { label: t("contact"), href: "/#contato" },
  ];

  return (
    <footer className="border-t border-white/10 bg-background">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">

          {/* Identidade */}
          <div>
            <Link href="/" className="text-lg font-bold text-foreground">
              Nsimba Afonso
            </Link>

            <p className="mt-2 text-sm text-muted">
              {t("profession")}
            </p>

            <div className="mt-4 flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="text-muted transition-colors hover:text-primary"
                >
                  <i className={`${social.icon} text-lg`}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Navegação */}
          <nav
            aria-label={t("navigation")}
            className="flex flex-wrap gap-x-6 gap-y-3"
          >
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-muted transition-colors hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Direitos reservados */}
        <div className="mt-8 border-t border-white/10 pt-6">
          <p className="text-center text-xs text-muted md:text-left">
            &copy; {year ?? "2026"} Nsimba Afonso. {t("copyright")}
          </p>
        </div>
      </div>
    </footer>
  );
}
