import { Shield, Camera, Smartphone } from "lucide-react";
import WhatsAppButton from "./WhatsAppButton";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-background py-16 md:py-24">
      <div className="absolute inset-0 bg-gradient-to-br from-[#2FAE5E]/5 to-transparent" />
      <div className="container mx-auto px-4 relative">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-[#2FAE5E]/10 text-[#1F7A47] px-4 py-2 rounded-full mb-6 text-sm font-medium">
            <Shield className="w-4 h-4" />
            J&S Tecnología y Construcción
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#1F2933] mb-6 leading-tight text-balance">
            Cámaras de seguridad con instalación profesional
          </h1>

          <p className="text-xl md:text-2xl text-[#6B7280] mb-8 leading-relaxed text-pretty">
            Controlá tu casa o negocio desde el celular
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <WhatsAppButton size="large" />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-[#6B7280]">
            <div className="flex items-center gap-2">
              <Camera className="w-5 h-5 text-[#2FAE5E]" />
              <span className="text-sm">Instalación profesional</span>
            </div>
            <div className="flex items-center gap-2">
              <Smartphone className="w-5 h-5 text-[#2FAE5E]" />
              <span className="text-sm">Control remoto</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-[#2FAE5E]" />
              <span className="text-sm">Soporte técnico real</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
