import { MapPin, Sun, HandHeart, ThumbsUp } from 'lucide-react'

const reasons = [
  {
    icon: MapPin,
    title: 'Producto Local',
    description:
      'Trabajamos directamente con agricultores de la zona, apoyando la economía local y reduciendo la huella de carbono.',
  },
  {
    icon: Sun,
    title: 'Siempre de Temporada',
    description:
      'Respetamos los ciclos naturales. Cada fruta y verdura llega en su mejor momento de maduración y sabor.',
  },
  {
    icon: HandHeart,
    title: 'Seleccionado a Diario',
    description:
      'Cada mañana elegimos personalmente las mejores piezas. Lo que no cumple nuestro estándar, no llega a la tienda.',
  },
  {
    icon: ThumbsUp,
    title: 'Trato Personalizado',
    description:
      'Te asesoramos, preparamos encargos a medida y cuidamos cada detalle para que tu experiencia sea única.',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="py-10 md:py-10 px-6 md:px-10 bg-green-900 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-green-800/50 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-amber-500/10 rounded-full translate-y-1/2 -translate-x-1/2" />

      <div className="w-full max-w-[1280px] mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <p className="text-amber-400 font-semibold text-sm tracking-[0.2em] uppercase mb-3">
            Nuestra diferencia
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-white mb-5">
            Por qué elegirnos
          </h2>
          <p className="text-green-100/70 max-w-[600px] mx-auto text-base md:text-lg">
            No somos una frutería más. Somos tu conexión directa con el campo.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {reasons.map((reason, i) => (
            <div
              key={i}
              className="group text-center p-8 md:p-10 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-16 h-16 bg-amber-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-amber-500/30 transition-colors">
                <reason.icon className="w-8 h-8 text-amber-400" />
              </div>
              <h3 className="font-heading text-lg md:text-xl font-bold text-white mb-4">
                {reason.title}
              </h3>
              <p className="text-green-100/70 text-sm leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-20 md:mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 pt-14 border-t border-white/10">
          {[
            { value: '15+', label: 'Años de experiencia' },
            { value: '30+', label: 'Agricultores locales' },
            { value: '200+', label: 'Productos disponibles' },
            { value: '4.9', label: 'Valoración media' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <p className="font-heading text-3xl md:text-5xl font-bold text-amber-400">
                {stat.value}
              </p>
              <p className="text-green-100/60 text-sm mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
