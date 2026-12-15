import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/config/site";

export function WhatsAppFloat() {
  return (
    <a
      href={getWhatsAppUrl(
        "Hello Integrated Core Limited, I'd like to discuss a project or NFC order."
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Integrated Core Limited on WhatsApp"
      className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-sage-light/40 bg-sage px-4 py-3 text-sm font-semibold text-ink shadow-lg shadow-black/40 transition-transform hover:scale-105 hover:bg-sage-light"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}