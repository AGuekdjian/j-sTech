import { Shield } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1F2933] text-white py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#2FAE5E]">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold">J&S</span>
                <span className="text-xs text-gray-400">
                  Tecnología y Construcción
                </span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Instalación profesional de cámaras de seguridad y sistemas de
              alarmas para hogares y comercios.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Servicios</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>Cámaras de seguridad</li>
              <li>Alarmas inalámbricas</li>
              <li>Alarmas cableadas</li>
              <li>Servicio técnico</li>
              <li>Mantenimiento</li>
            </ul>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4">Enlaces</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <a
                  href="#servicios"
                  className="hover:text-[#2FAE5E] transition-colors"
                >
                  Servicios
                </a>
              </li>
              <li>
                <a
                  href="#precios"
                  className="hover:text-[#2FAE5E] transition-colors"
                >
                  Kits y Precios
                </a>
              </li>
              <li>
                <a
                  href="#nosotros"
                  className="hover:text-[#2FAE5E] transition-colors"
                >
                  Nosotros
                </a>
              </li>
              <li>
                <a
                  href="#contacto"
                  className="hover:text-[#2FAE5E] transition-colors"
                >
                  Contacto
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-700 text-center text-gray-400 text-sm">
          <p>
            © {currentYear} J&S Tecnología y Construcción. Todos los derechos
            reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
