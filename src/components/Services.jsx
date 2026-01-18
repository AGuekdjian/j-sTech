import { Camera, Home, Building2, Wifi, Cable, Wrench } from "lucide-react";

const services = [
  {
    icon: Camera,
    title: "Instalación de cámaras de seguridad",
    description:
      "Cámaras HD y Full HD con visión nocturna y acceso remoto desde tu celular.",
  },
  {
    icon: Home,
    title: "Kits de seguridad para hogares",
    description:
      "Soluciones completas diseñadas para proteger tu hogar y familia.",
  },
  {
    icon: Building2,
    title: "Kits de seguridad para comercios",
    description:
      "Sistemas profesionales para negocios con múltiples cámaras y grabación continua.",
  },
  {
    icon: Wifi,
    title: "Alarmas inalámbricas",
    description:
      "Sistemas de alarma sin cables, fáciles de instalar y expandir según tus necesidades.",
  },
  {
    icon: Cable,
    title: "Alarmas cableadas",
    description:
      "Instalación profesional de sistemas de alarma cableados para máxima confiabilidad.",
  },
  {
    icon: Wrench,
    title: "Servicio técnico y mantenimiento",
    description:
      "Soporte continuo, mantenimiento preventivo y reparaciones de equipos.",
  },
];

export default function ServicesSection() {
  return (
    <section id="servicios" className="py-16 md:py-24 bg-[#F9FAF9]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1F2933] text-balance">
            Nuestros Servicios
          </h2>
          <p className="mt-4 text-[#6B7280] text-lg">
            Soluciones integrales de seguridad para hogares y comercios con
            instalación profesional.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="group bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-200 border border-[#E5E7EB]"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-[#2FAE5E]/10 group-hover:bg-[#2FAE5E] transition-colors duration-200">
                <service.icon className="h-6 w-6 text-[#2FAE5E] group-hover:text-white transition-colors duration-200" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[#1F2933]">
                {service.title}
              </h3>
              <p className="mt-2 text-[#6B7280] text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
