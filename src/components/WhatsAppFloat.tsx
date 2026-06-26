import { MessageCircle } from "lucide-react";
import { track } from "@/hooks/useTrack";

export function WhatsAppFloat() {
  return (
    <a
      href={`https://wa.me/5551983433435?text=${encodeURIComponent("Olá! Gostaria de mais informações sobre os produtos Makinasul.")}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Fale conosco pelo WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 group"
      onClick={() => track("whatsapp_click", { source: "float" })}
    >
      {/* Tooltip */}
      <span className="hidden sm:block opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-200 bg-gray-900 text-white text-xs font-medium px-3 py-1.5 rounded-full shadow-lg whitespace-nowrap">
        Fale conosco
      </span>

      {/* Button */}
      <div className="w-14 h-14 bg-[#25D366] hover:bg-[#20bd5a] rounded-full shadow-lg hover:shadow-xl flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95">
        <MessageCircle className="w-7 h-7 text-white" />
        {/* Pulse ring */}
        <span className="absolute w-14 h-14 rounded-full bg-[#25D366] opacity-30 animate-ping" />
      </div>
    </a>
  );
}
