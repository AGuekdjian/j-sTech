import { Shield } from "lucide-react";
import WhatsAppButton from "./WhatsAppButton";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-[#E5E7EB]">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#2FAE5E] rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-[#1F2933] text-lg">
              J&S Tecnología
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <a
              href="#servicios"
              className="text-[#6B7280] hover:text-[#1F7A47] transition-colors text-sm font-medium"
            >
              Servicios
            </a>
            <a
              href="#kits"
              className="text-[#6B7280] hover:text-[#1F7A47] transition-colors text-sm font-medium"
            >
              Kits
            </a>
            <a
              href="#nosotros"
              className="text-[#6B7280] hover:text-[#1F7A47] transition-colors text-sm font-medium"
            >
              Nosotros
            </a>
            <a
              href="#contacto"
              className="text-[#6B7280] hover:text-[#1F7A47] transition-colors text-sm font-medium"
            >
              Contactanos
            </a>
          </nav>

          <WhatsAppButton size="small" text="Contactar" />
        </div>
      </div>
    </header>
  );
}
