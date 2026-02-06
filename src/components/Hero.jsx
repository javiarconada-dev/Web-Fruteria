import { ArrowDown } from 'lucide-react'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=1920&q=80)',
        }}
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-green-950/70 via-green-900/50 to-green-950/80" />

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-amber-400/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-green-500/10 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 md:px-10 w-full max-w-[900px] mx-auto">
        <p className="text-amber-400 font-body text-xs md:text-base font-semibold tracking-[0.3em] uppercase mb-6">
          Frutas y verduras de proximidad
        </p>
        <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
          La Huerta
          <br />
          <span className="text-amber-400">de Lucía</span>
        </h1>
        <p className="text-base md:text-xl text-green-100/90 max-w-[600px] mx-auto mb-10 leading-relaxed">
          Del campo a tu mesa, cada día. Seleccionamos lo mejor de la huerta
          para que disfrutes del auténtico sabor de lo fresco.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#productos"
            className="w-full sm:w-auto bg-amber-500 hover:bg-amber-600 text-white font-semibold px-6 md:px-8 py-3.5 md:py-4 rounded-full text-base md:text-lg text-center transition-all hover:shadow-xl hover:shadow-amber-500/25 hover:-translate-y-0.5"
          >
            Descubre nuestros productos
          </a>
          <a
            href="#nosotros"
            className="w-full sm:w-auto border-2 border-white/30 text-white hover:bg-white/10 font-semibold px-6 md:px-8 py-3.5 md:py-4 rounded-full text-base md:text-lg text-center transition-all"
          >
            Nuestra historia
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#productos"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 hover:text-white transition-colors animate-bounce"
        aria-label="Desplázate hacia abajo"
      >
        <ArrowDown className="w-6 h-6" />
      </a>
    </section>
  )
}
