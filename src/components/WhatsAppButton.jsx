import { FaWhatsapp } from 'react-icons/fa';

export default function WhatsAppButton() {
  // Número do cliente (formatado para leitura)
  const phoneNumberRaw = "5511950204650";
  // Sanitiza para o padrão exigido por wa.me (apenas dígitos)
  const phoneNumber = phoneNumberRaw.replace(/\D/g, "");
  const message = encodeURIComponent("Olá! Gostaria de mais informações sobre os processos da Traviss.");

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:bg-[#20ba5a] transition-all duration-300 hover:scale-110 flex items-center justify-center group"
      aria-label="Fale conosco no WhatsApp"
    >
      <FaWhatsapp className="w-8 h-8" />
      {/* Tooltip opcional que aparece no hover */}
      <span className="absolute right-full mr-3 bg-white text-gray-800 text-sm font-bold py-1 px-3 rounded shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        Fale Conosco
      </span>
    </a>
  );
}