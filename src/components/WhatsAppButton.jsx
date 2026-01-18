import { MessageCircle } from "lucide-react";

export default function WhatsAppButton({
  size = "default",
  text = "Consultar por WhatsApp",
}) {
  const whatsappNumber =
    import.meta.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "59892341508";
  const message = encodeURIComponent(
    "Hola, me interesa consultar sobre cámaras de seguridad"
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

  const sizeClasses = {
    default: "px-6 py-3 text-base",
    large: "px-8 py-4 text-lg",
    small: "px-4 py-2 text-sm",
  };

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`
        inline-flex items-center gap-3 
        bg-[#25D366] hover:bg-[#20BD5A] 
        text-white font-semibold 
        rounded-full shadow-lg hover:shadow-xl 
        transition-all duration-300 
        transform hover:scale-105
        ${sizeClasses[size]}
      `}
    >
      <MessageCircle className="w-5 h-5" />
      {text}
    </a>
  );
}
