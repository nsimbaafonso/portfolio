"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/navigation";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const t = useTranslations("Header");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const navigation = [
    { label: t("home"), href: "/" },
    { label: t("about"), href: "/#sobre-mim" },
    { label: t("skills"), href: "/#competencias" },
    { label: t("services"), href: "/#servicos" },
    { label: t("projects"), href: "/#projetos" },
    { label: t("experience"), href: "/#experiencia" },
    { label: t("contact"), href: "/#contato" },
  ];

  const closeMenu = () => setMenuOpen(false);

  const changeLanguage = (newLocale) => {
    closeMenu();
    router.replace(pathname, { locale: newLocale });
  };

  return (
    <header
      className={`
        fixed top-0 left-0 z-70 w-full
        border-b border-white/10
        transition-colors duration-300
        ${menuOpen
          ? "border-transparent bg-transparent"
          : "bg-background/95 backdrop-blur-lg"
        }
      `}
    >
      {/* Backdrop */}
      <div
        onClick={closeMenu}
        aria-hidden="true"
        className={`
          fixed inset-0 z-1 bg-black/70 backdrop-blur-sm
          transition-all duration-300 lg:hidden
          ${menuOpen ? "visible opacity-100" : "invisible opacity-0"}
        `}
      />

      <div className="relative z-2 mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <Link
          href="/"
          onClick={closeMenu}
          className="text-xl font-bold tracking-tight text-foreground"
        >
          Nsimba Afonso
        </Link>

        {/* Menu único */}
        <nav
          id="mobile-navigation"
          aria-label={t("home")}
          className={`
            fixed right-0 top-0 z-3 flex h-dvh w-[85%] max-w-sm
            flex-col bg-surface px-7 py-8 shadow-2xl
            transition-transform duration-500 ease-in-out
            ${menuOpen ? "translate-x-0" : "translate-x-full"}

            lg:static lg:h-auto lg:w-auto lg:max-w-none
            lg:translate-x-0 lg:flex-row lg:items-center
            lg:gap-7 lg:bg-transparent lg:p-0
            lg:shadow-none lg:transition-none
          `}
        >
          {/* Fechar menu mobile */}
          <div className="mb-8 flex justify-end lg:hidden">
            <button
              type="button"
              onClick={closeMenu}
              aria-label={t("closeMenu")}
              className="flex h-10 w-10 items-center justify-center text-muted transition-colors hover:text-primary"
            >
              <i className="fas fa-xmark text-2xl"></i>
            </button>
          </div>

          {/* Idiomas */}
          <div className="mb-8 flex items-center gap-3 border-b border-white/10 pb-6 lg:mb-0 lg:border-0 lg:pb-0">
            <i className="fas fa-globe text-sm text-primary"></i>

            <select
              value={locale}
              onChange={(e) => changeLanguage(e.target.value)}
              aria-label={t("selectLanguage")}
              className="cursor-pointer bg-transparent text-sm font-medium text-foreground outline-none"
            >
              <option value="pt" className="bg-surface">Português</option>
              <option value="en" className="bg-surface">English</option>
              <option value="fr" className="bg-surface">Français</option>
            </select>
          </div>

          {/* Links */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:gap-7">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="
                  border-b border-white/5 py-4
                  text-base font-medium text-muted
                  transition-colors duration-300 hover:text-primary
                  lg:border-0 lg:py-0 lg:text-sm
                "
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>

        {/* Botão mobile */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? t("closeMenu") : t("openMenu")}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          className="flex h-10 w-10 items-center justify-center text-foreground transition-colors hover:text-primary lg:hidden"
        >
          <i className={`fas ${menuOpen ? "fa-xmark" : "fa-bars"} text-xl`}></i>
        </button>
      </div>
    </header>
  );
}
