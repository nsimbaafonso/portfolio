import Hero from "@/components/home/Hero";
import Sobre from "@/components/home/Sobre";
import Competencias from "@/components/home/Competencias";
import Servicos from "@/components/home/Servicos";
import Projetos from "@/components/home/Projetos";
import Experiencia from "@/components/home/Experiencia";
import Contato from "@/components/home/Contato";

export const metadata = {
  title: "Nsimba Afonso",
  description:
    "Sou Nsimba Afonso, desenvolvedor web com experiência em criação de websites, aplicações web e sistemas de gestão. Conheça os meus projetos e competências em PHP, Laravel, React e Next.js.",

  alternates: {
    canonical: "/",
  },

  keywords: [
    "Nsimba Afonso",
    "Desenvolvedor Web",
    "Programador Web",
    "Desenvolvimento de Websites",
    "Aplicações Web",
    "Sistemas de Gestão",
    "PHP",
    "Laravel",
    "JavaScript",
    "React",
    "Next.js",
    "MySQL",
  ],

  authors: [{ name: "Nsimba Afonso" }],
  creator: "Nsimba Afonso",

  openGraph: {
    type: "website",
    locale: "pt_AO",
    title: "Nsimba Afonso",
    description:
      "Conheça o trabalho de Nsimba Afonso no desenvolvimento de websites, aplicações web e sistemas de gestão, com projetos desenvolvidos em PHP, Laravel, React e Next.js.",
    siteName: "Nsimba Afonso",
    images: [
      {
        url: "/img/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Nsimba Afonso",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Nsimba Afonso",
    description:
      "Desenvolvimento de websites, aplicações web e sistemas de gestão. Conheça os meus projetos e competências.",
    images: ["/img/og-image.jpg"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Sobre />
      <Competencias />
      <Servicos />
      <Projetos />
      <Experiencia />
      <Contato />
    </>
  );
}
