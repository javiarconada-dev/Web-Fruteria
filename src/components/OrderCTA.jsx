import { MessageCircle, Phone } from 'lucide-react'

export default function OrderCTA() {
  return (
    <section
      id="encargo"
      className="py-10 md:py-10 px-6 md:px-10 relative overflow-hidden"
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=1920&q=80)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-green-950/90 to-green-900/85" />

      <div className="relative z-10 w-full max-w-[800px] mx-auto text-center">
        <p className="text-amber-400 font-semibold text-sm tracking-[0.2em] uppercase mb-4">
          Servicio de encargos
        </p>
        <h2 className="font-heading text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
          Haz tu encargo y lo tenemos
          <span className="text-amber-400"> listo para ti</span>
        </h2>
        <p className="text-green-100/80 text-base md:text-lg max-w-[600px] mx-auto mb-12 leading-relaxed">
          Prepara tu lista y nosotros nos encargamos. Encargos de fruta,
          verdura, cestas de regalo o zumos naturales. Llámanos o escríbenos
          por WhatsApp y lo tendremos preparado cuando llegues.
        </p>

        <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
          <a
            href="https://wa.me/34963001234?text=Hola%2C%20me%20gustar%C3%ADa%20hacer%20un%20encargo"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-green-600 hover:bg-green-500 text-white font-semibold px-6 md:px-8 py-4 rounded-full text-base md:text-lg transition-all hover:shadow-xl hover:shadow-green-500/25 hover:-translate-y-0.5"
          >
            <MessageCircle className="w-5 h-5 shrink-0" />
            Pedir por WhatsApp
          </a>
          <a
            href="tel:+34963001234"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 border-2 border-white/30 text-white hover:bg-white/10 font-semibold px-6 md:px-8 py-4 rounded-full text-base md:text-lg transition-all"
          >
            <Phone className="w-5 h-5 shrink-0" />
            Llamar ahora
          </a>
        </div>

        <p className="text-green-100/50 text-sm mt-10">
          Encargos con al menos 2 horas de antelación. Recogida en tienda.
        </p>
      </div>
    </section>
  )
}
