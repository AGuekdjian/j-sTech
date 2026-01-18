import { Sun, Sparkles } from "lucide-react";
import WhatsAppButton from "./WhatsAppButton";

export default function Promotion() {
  return (
    <section className="py-16 md:py-20 bg-gradient-to-r from-[#2FAE5E] to-[#1F7A47]">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 text-white px-4 py-2 rounded-full mb-6 text-sm font-medium">
            <Sparkles className="w-4 h-4" />
            Oferta por tiempo limitado
          </div>

          <div className="flex items-center justify-center gap-3 mb-4">
            <Sun className="w-10 h-10 text-yellow-300" />
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
              Promo de verano
            </h2>
            <Sun className="w-10 h-10 text-yellow-300" />
          </div>

          <p className="text-white/90 text-lg md:text-xl mb-8 leading-relaxed max-w-xl mx-auto">
            Aprovechá esta temporada para proteger tu hogar o negocio con
            descuentos especiales en instalación
          </p>

          <WhatsAppButton size="large" text="Consultar promoción" />
        </div>
      </div>
    </section>
  );
}
