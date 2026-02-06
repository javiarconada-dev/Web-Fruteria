import { Quote } from 'lucide-react'

export default function About() {
  return (
    <section id="nosotros" className="py-24 md:py-32 px-6 md:px-10 bg-cream">
      <div className="w-full max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1573246123716-6b1782bfc499?w=800&q=80"
                alt="Interior de La Huerta de Lucía"
                className="w-full h-[500px] object-cover"
                loading="lazy"
              />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-6 max-w-[240px] hidden md:block">
              <Quote className="w-8 h-8 text-amber-500 mb-2" />
              <p className="text-green-900 font-heading text-sm italic leading-relaxed">
                "La calidad no es un acto, es un hábito que practicamos cada
                mañana."
              </p>
              <p className="text-amber-600 text-xs font-semibold mt-3">
                — Lucía Martínez, fundadora
              </p>
            </div>
            {/* Decorative */}
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-amber-400/20 rounded-full -z-10" />
            <div className="absolute -bottom-4 -left-8 w-32 h-32 bg-green-500/10 rounded-full -z-10" />
          </div>

          {/* Text Side */}
          <div>
            <p className="text-amber-600 font-semibold text-sm tracking-[0.2em] uppercase mb-3">
              Sobre nosotros
            </p>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-green-900 mb-6">
              Una historia de pasión
              <span className="text-amber-500"> por lo auténtico</span>
            </h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                La Huerta de Lucía nació en 2009, cuando Lucía Martínez decidió
                convertir la tradición familiar en un proyecto de vida. Su
                abuelo, agricultor en la vega del Turia, le enseñó que la mejor
                fruta es la que se recoge en su punto justo y se lleva a la mesa
                sin prisas ni intermediarios.
              </p>
              <p>
                Lo que empezó como un pequeño puesto en el mercado del barrio se
                ha convertido en una referencia para quienes buscan producto
                auténtico, de proximidad y con sabor real. Hoy trabajamos con
                más de 30 agricultores locales y seleccionamos personalmente cada
                pieza que llega a nuestra tienda.
              </p>
              <p>
                Nuestro compromiso es sencillo: que cada fruta, cada verdura,
                cada producto que te lleves tenga la calidad que tú mereces.
                Sin atajos, sin artificios. Solo lo bueno de verdad.
              </p>
            </div>

            {/* Values */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                'Producto de proximidad',
                'Selección diaria',
                'Sin intermediarios',
                'Compromiso ecológico',
              ].map((value, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-amber-500 rounded-full shrink-0" />
                  <span className="text-green-800 text-sm font-medium">
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
