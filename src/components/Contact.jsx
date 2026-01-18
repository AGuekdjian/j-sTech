import WhatsAppButton from "./WhatsAppButton";
import { Home, Building2, Clock, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section id="contacto" className="py-16 md:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1F2933] text-balance">
              ¿Listo para proteger tu hogar o negocio?
            </h2>
            <p className="mt-4 text-[#6B7280] text-lg">
              Contactanos por WhatsApp y recibí una cotización personalizada sin
              compromiso. Respondemos en minutos.
            </p>

            {/* Features */}
            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-4 bg-[#F9FAF9] rounded-lg">
                <Home className="h-6 w-6 text-[#2FAE5E]" />
                <span className="text-[#1F2933] font-medium">Hogares</span>
              </div>
              <div className="flex items-center gap-3 p-4 bg-[#F9FAF9] rounded-lg">
                <Building2 className="h-6 w-6 text-[#2FAE5E]" />
                <span className="text-[#1F2933] font-medium">Comercios</span>
              </div>
              <div className="flex items-center gap-3 p-4 bg-[#F9FAF9] rounded-lg">
                <Clock className="h-6 w-6 text-[#2FAE5E]" />
                <span className="text-[#1F2933] font-medium">
                  Respuesta rápida
                </span>
              </div>
              <div className="flex items-center gap-3 p-4 bg-[#F9FAF9] rounded-lg">
                <MapPin className="h-6 w-6 text-[#2FAE5E]" />
                <span className="text-[#1F2933] font-medium">
                  Servicio local
                </span>
              </div>
            </div>

            <div className="mt-8">
              <WhatsAppButton
                text="Consultar por WhatsApp"
                message="Hola, me interesa consultar sobre cámaras y alarmas de seguridad."
                size="large"
              />
            </div>

            <p className="mt-4 text-sm text-[#6B7280]">
              Atendemos hogares y comercios
            </p>
          </div>

          {/* Contact Card */}
          <div className="lg:pl-8">
            <div className="bg-[#F9FAF9] rounded-2xl p-8 border border-[#E5E7EB]">
              <h3 className="text-xl font-bold text-[#1F2933] mb-6">
                J&S Tecnología y Construcción
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#2FAE5E]/10">
                    <svg
                      className="h-5 w-5 text-[#2FAE5E]"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-medium text-[#1F2933]">WhatsApp</p>
                    <p className="text-[#6B7280] text-sm">
                      Respuesta inmediata
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#2FAE5E]/10">
                    <Clock className="h-5 w-5 text-[#2FAE5E]" />
                  </div>
                  <div>
                    <p className="font-medium text-[#1F2933]">
                      Horario de atención
                    </p>
                    <p className="text-[#6B7280] text-sm">
                      Lunes a Sábado, 9:00 - 19:00
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#2FAE5E]/10">
                    <MapPin className="h-5 w-5 text-[#2FAE5E]" />
                  </div>
                  <div>
                    <p className="font-medium text-[#1F2933]">
                      Área de cobertura
                    </p>
                    <p className="text-[#6B7280] text-sm">
                      Montevideo y área metropolitana
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E5E7EB]">
                <p className="text-sm text-[#6B7280] text-center">
                  Cotización sin compromiso • Instalación profesional
                  garantizada
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
