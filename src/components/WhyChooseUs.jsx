import {
  Users,
  Zap,
  Wifi,
  Cable,
  HeadphonesIcon,
  UserCheck,
} from "lucide-react";

const benefits = [
  {
    icon: Users,
    title: "Equipo técnico profesional",
    description:
      "Personal capacitado con experiencia en instalación de sistemas de seguridad.",
  },
  {
    icon: Zap,
    title: "Instalación directa y responsable",
    description:
      "Trabajamos directamente con vos, sin terceros ni demoras innecesarias.",
  },
  {
    icon: Wifi,
    title: "Alarmas inalámbricas",
    description:
      "Sistemas modernos sin cables, fáciles de instalar y expandir.",
  },
  {
    icon: Cable,
    title: "Alarmas cableadas",
    description: "Opciones cableadas para máxima estabilidad y confiabilidad.",
  },
  {
    icon: HeadphonesIcon,
    title: "Soporte post-instalación",
    description:
      "Te acompañamos después de la instalación con soporte técnico continuo.",
  },
  {
    icon: UserCheck,
    title: "Sin intermediarios",
    description:
      "Tratás directamente con quienes realizan el trabajo, sin costos adicionales.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="nosotros" className="py-16 md:py-24 bg-[#F9FAF9]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1F2933] text-balance">
            ¿Por qué elegirnos?
          </h2>
          <p className="mt-4 text-[#6B7280] text-lg">
            Nos diferenciamos por nuestro compromiso con la calidad y el
            servicio personalizado.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit) => (
            <div key={benefit.title} className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#2FAE5E]/10">
                <benefit.icon className="h-6 w-6 text-[#2FAE5E]" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-[#1F2933]">
                  {benefit.title}
                </h3>
                <p className="mt-1 text-[#6B7280] text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
