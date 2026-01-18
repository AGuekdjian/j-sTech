import { Check, Camera } from "lucide-react";
import WhatsAppButton from "./WhatsAppButton";

const pricingPlans = [
  {
    name: "Kit Básico",
    cameras: "4 cámaras",
    price: "300",
    features: [
      "4 cámaras HD",
      "Grabador DVR incluido",
      "Disco duro 500GB",
      "Instalación incluida",
      "Configuración app móvil",
      "Garantía 1 año",
    ],
    popular: false,
  },
  {
    name: "Kit Intermedio",
    cameras: "Full HD",
    price: "450",
    features: [
      "4 cámaras Full HD 1080p",
      "Grabador DVR 8 canales",
      "Disco duro 1TB",
      "Instalación incluida",
      "Configuración app móvil",
      "Visión nocturna mejorada",
      "Garantía 2 años",
    ],
    popular: true,
  },
  {
    name: "Kit Plus",
    cameras: "8 cámaras",
    price: "650",
    features: [
      "8 cámaras Full HD 1080p",
      "Grabador DVR 16 canales",
      "Disco duro 2TB",
      "Instalación incluida",
      "Configuración app móvil",
      "Cámaras para exterior",
      "Soporte prioritario",
      "Garantía 2 años",
    ],
    popular: false,
  },
];

export default function PricingSection() {
  return (
    <section id="precios" className="py-16 md:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1F2933] text-balance">
            Kits y Precios
          </h2>
          <p className="mt-4 text-[#6B7280] text-lg">
            Elegí el kit que mejor se adapte a tus necesidades. Todos incluyen
            instalación profesional.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {pricingPlans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-6 md:p-8 ${
                plan.popular
                  ? "bg-[#2FAE5E] text-white shadow-xl scale-105"
                  : "bg-white border border-[#E5E7EB] shadow-sm"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-[#1F7A47] text-white text-xs font-semibold px-4 py-1 rounded-full">
                    Más Popular
                  </span>
                </div>
              )}

              <div className="flex items-center gap-3 mb-4">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                    plan.popular ? "bg-white/20" : "bg-[#2FAE5E]/10"
                  }`}
                >
                  <Camera
                    className={`h-5 w-5 ${
                      plan.popular ? "text-white" : "text-[#2FAE5E]"
                    }`}
                  />
                </div>
                <div>
                  <h3
                    className={`text-lg font-bold ${
                      plan.popular ? "text-white" : "text-[#1F2933]"
                    }`}
                  >
                    {plan.name}
                  </h3>
                  <p
                    className={`text-sm ${
                      plan.popular ? "text-white/80" : "text-[#6B7280]"
                    }`}
                  >
                    {plan.cameras}
                  </p>
                </div>
              </div>

              <div className="mb-6 lg:flex">
                <span
                  className={`text-sm lg:pt-4 lg:mr-2 ${
                    plan.popular ? "text-white/80" : "text-[#6B7280]"
                  }`}
                >
                  Desde
                </span>
                <div className="flex items-baseline gap-1">
                  <span
                    className={`text-4xl font-bold ${
                      plan.popular ? "text-white" : "text-[#1F2933]"
                    }`}
                  >
                    USD {plan.price}
                  </span>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check
                      className={`h-5 w-5 shrink-0 ${
                        plan.popular ? "text-white" : "text-[#2FAE5E]"
                      }`}
                    />
                    <span
                      className={`text-sm ${
                        plan.popular ? "text-white/90" : "text-[#6B7280]"
                      }`}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <WhatsAppButton
                text="Consultar"
                message={`Hola, me interesa el ${plan.name} de cámaras de seguridad.`}
                className={`w-full ${
                  plan.popular
                    ? "!bg-white !text-[#2FAE5E] hover:!bg-white/90"
                    : ""
                }`}
              />
            </div>
          ))}
        </div>

        {/* Alarm Systems */}
        <div className="mt-12 max-w-2xl mx-auto">
          <div className="bg-[#F9FAF9] rounded-2xl p-6 md:p-8 text-center border border-[#E5E7EB]">
            <h3 className="text-xl font-bold text-[#1F2933] mb-2">
              Sistemas de Alarmas
            </h3>
            <p className="text-[#6B7280] mb-4">
              Alarmas inalámbricas y cableadas para hogares y comercios
            </p>
            <p className="text-2xl font-bold text-[#2FAE5E] mb-4">
              Cotización personalizada
            </p>
            <WhatsAppButton
              text="Solicitar cotización"
              message="Hola, me interesa cotizar un sistema de alarmas."
            />
          </div>
        </div>

        {/* Disclaimer */}
        <p className="mt-8 text-center text-sm text-[#6B7280]">
          * Precios orientativos – cotización final sin compromiso
        </p>
      </div>
    </section>
  );
}
