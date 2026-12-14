import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";

const WhatsAppButton = () => {
  return (
    <a
      href={siteConfig.contact.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact us on WhatsApp"
      title="Contact us on WhatsApp"
      className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 md:bottom-6 md:right-6 z-50 inline-flex items-center justify-center w-14 h-14 rounded-full bg-whatsapp-deep text-primary-foreground hover:bg-teal-800 hover:scale-105 active:scale-[0.98] transition-[background-color,transform] duration-150 shadow-card border border-teal-700/20"
    >
      <MessageCircle size={26} />
    </a>
  );
};

export default WhatsAppButton;
