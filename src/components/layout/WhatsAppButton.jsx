import { MessageCircle } from "lucide-react";
import { RESTAURANT_INFO } from "../../lib/constants";

export function WhatsAppButton() {
  const isEnabled = RESTAURANT_INFO.whatsappEnabled;
  
  const handleClick = (e) => {
    if (!isEnabled) {
      e.preventDefault();
      return;
    }
    const url = `https://wa.me/258844506174?text=${encodeURIComponent(RESTAURANT_INFO.whatsappMessage)}`;
    window.open(url, "_blank");
  };

  return (
    <button
      onClick={handleClick}
      className={`fixed bottom-20 md:bottom-6 right-6 z-40 p-3 md:p-4 rounded-full shadow-lg transition-transform duration-300 flex items-center justify-center ${
        isEnabled 
          ? "bg-[#25D366] hover:scale-110 cursor-pointer text-white" 
          : "bg-gray-400 cursor-not-allowed text-gray-200 opacity-70"
      }`}
      aria-label="Contactar via WhatsApp"
      title={isEnabled ? "Contactar via WhatsApp" : "WhatsApp indisponivel brevemente"}
    >
      <MessageCircle className="w-6 h-6 md:w-8 md:h-8" />
    </button>
  );
}