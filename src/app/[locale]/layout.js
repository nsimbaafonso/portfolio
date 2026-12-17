import { Poppins } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { routing } from "@/i18n/routing";

import "../globals.css";

import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import WhatsAppButton from "@/components/whatsapp/WhatsAppButton";
import { Toaster } from "react-hot-toast";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

// SEO GLOBAL DO SITE
export const metadata = {
  metadataBase: new URL("https://nsimbaafonso.vercel.app"),
};

// Dados estruturados Schema.org
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Nsimba Afonso",
  url: "https://nsimbaafonso.vercel.app",
  image: "https://nsimbaafonso.vercel.app/img/me.png",
  jobTitle: "Desenvolvedor Web",
  description:
    "Desenvolvedor web com experiência em criação de websites, aplicações web e sistemas de gestão.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Luanda",
    addressCountry: "AO",
  },
  knowsAbout: [
    "Desenvolvimento Web",
    "PHP",
    "Laravel",
    "JavaScript",
    "React",
    "Next.js",
    "MySQL",
  ],
  sameAs: [
    "https://linkedin.com/in/nsimba-afonso",
    "https://github.com/nsimbaafonso",
  ],
};

// Geração estática dos idiomas
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({ children, params }) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return (
    <html lang={locale}>
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.3.1/css/all.css"
          integrity="sha512-x9WwyMYBnlXMNQ6kQ/Lyzu1NqIhLQKL5Oq6xByfXuRj7s9CskyCbLv/1IjqzJmXwFXWr0ov6jBV7Qbc0hh9nHg=="
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
      </head>

      <body className={`${poppins.className} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd),
          }}
        />

        <NextIntlClientProvider>
          <Header />

          <main>{children}</main>

          <WhatsAppButton />

          <Toaster
            position="top-right"
            containerStyle={{
              zIndex: 10000,
            }}
          />

          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
