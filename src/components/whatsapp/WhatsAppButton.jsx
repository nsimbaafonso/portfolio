export default function WhatsAppButton({
  phone = "244974636955",
  size = 64,
  tooltip = "Fale comigo no WhatsApp",
}) {
  const message =
    "Olá, Afonso! Encontrei o teu portfólio e gostaria de falar contigo sobre um possível projeto ou serviço.";

  const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 group">
      {/* Tooltip */}
      <span className="absolute right-full top-1/2 mr-3 hidden -translate-y-1/2 animate-fade-left whitespace-nowrap rounded-md bg-neutral-900 px-3 py-1 text-sm text-white shadow-lg group-hover:block">
        {tooltip}
      </span>

      {/* Botão WhatsApp */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={tooltip}
        style={{ width: size, height: size }}
        className="relative flex items-center justify-center rounded-full bg-green-500 transition duration-300 hover:scale-110 hover:bg-green-600"
      >
        {/* Borda animada */}
        <span className="absolute inset-0 animate-ping rounded-full border-4 border-green-400"></span>

        <span className="absolute inset-0 animate-ping rounded-full border-4 border-green-400 opacity-50 delay-200"></span>

        {/* Ícone */}
        <i className="fab fa-whatsapp relative z-10 text-2xl text-white"></i>
      </a>
    </div>
  );
}
