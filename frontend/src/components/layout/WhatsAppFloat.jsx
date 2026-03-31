import { MessageCircle } from 'lucide-react';

const WHATSAPP_NUMBER = "918779606667";

export const WhatsAppFloat = () => {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=Hello! I'm interested in learning more about Guru Vyas Academy.`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-110 z-50 transition-all duration-300 cursor-pointer animate-pulse-glow"
      data-testid="whatsapp-float"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
};
