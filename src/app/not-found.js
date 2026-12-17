import Image from "next/image";
import LinkButton from "@/components/ui/LinkButton";

// Configuração de Metadata
export const metadata = {
  title: "Página não encontrada | Nsimba Afonso",
  description:
    "A página que procuras não foi encontrada. Regressa ao portfólio de Nsimba Afonso para conhecer os seus projetos, competências e serviços.",

  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <section className="flex items-center justify-center bg-background px-5 pb-10 pt-28 sm:pt-32">
      <div className="flex w-full max-w-lg flex-col items-center text-center">
        <div className="relative w-full max-w-40 sm:max-w-47.5">
          <Image
            src="/img/404.png"
            alt="Página não encontrada"
            width={600}
            height={400}
            priority
            className="h-auto w-full object-contain"
          />
        </div>

        <h1 className="mt-5 text-2xl font-bold text-foreground sm:text-3xl md:text-4xl">
          Página não encontrada
        </h1>

        <p className="mt-3 max-w-sm text-xs leading-6 text-muted sm:text-sm sm:leading-7">
          A página que procuras não existe ou foi movida. Verifica o endereço
          ou volta à página inicial.
        </p>

        <div className="mt-6">
          <LinkButton href="/" variant="primary" size="md">
            Voltar ao início
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
