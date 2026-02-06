import { Apple, Carrot, Leaf, GlassWater, Gift } from 'lucide-react'

const categories = [
  {
    icon: Apple,
    title: 'Frutas de Temporada',
    description:
      'Naranjas, fresas, melocotones, higos... Cada estación trae sus mejores frutos directos del campo.',
    image:
      'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=600&q=80',
    color: 'from-orange-500/90 to-amber-500/70',
  },
  {
    icon: Carrot,
    title: 'Verduras Frescas',
    description:
      'Tomates de huerta, lechugas crujientes, pimientos y todo lo que necesitas para una cocina sana.',
    image:
      'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&q=80',
    color: 'from-green-600/90 to-green-500/70',
  },
  {
    icon: Leaf,
    title: 'Productos Ecológicos',
    description:
      'Cultivados sin pesticidas ni químicos. Certificación ecológica garantizada para tu tranquilidad.',
    image:
      'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&q=80',
    color: 'from-green-700/90 to-green-600/70',
  },
  {
    icon: GlassWater,
    title: 'Zumos Naturales',
    description:
      'Exprimidos en el momento con fruta 100% natural. Naranja, zanahoria, manzana y combinados.',
    image:
      'https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=600&q=80',
    color: 'from-amber-500/90 to-amber-400/70',
  },
  {
    icon: Gift,
    title: 'Cestas de Regalo',
    description:
      'Composiciones artesanales con las mejores frutas de temporada. El regalo perfecto y saludable.',
    image:
      'https://images.unsplash.com/photo-1498579485796-98be3abc076e?w=600&q=80',
    color: 'from-orange-600/90 to-orange-400/70',
  },
]

export default function Categories() {
  return (
    <section id="productos" className="py-24 md:py-32 px-6 md:px-10 bg-cream">
      <div className="w-full max-w-[1280px] mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-amber-600 font-semibold text-sm tracking-[0.2em] uppercase mb-3">
            Nuestros productos
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-green-900 mb-4">
            Frescura en cada categoría
          </h2>
          <p className="text-gray-600 max-w-[600px] mx-auto text-base md:text-lg">
            Trabajamos cada día para ofrecerte lo mejor de la tierra.
            Producto local, seleccionado a mano y siempre de temporada.
          </p>
        </div>

        {/* Categories Grid — 2 grandes arriba, 3 abajo */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-6 md:mb-8">
          {categories.slice(0, 2).map((cat, i) => (
            <CategoryCard key={i} cat={cat} tall />
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {categories.slice(2).map((cat, i) => (
            <CategoryCard key={i + 2} cat={cat} />
          ))}
        </div>
      </div>
    </section>
  )
}

function CategoryCard({ cat, tall }) {
  return (
    <div className="group relative rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
      <div className={`relative ${tall ? 'h-80 md:h-[420px]' : 'h-72 md:h-80'} overflow-hidden`}>
        <img
          src={cat.image}
          alt={cat.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          loading="lazy"
        />
        {/* Gradient fuerte para que el texto siempre sea legible */}
        <div className={`absolute inset-0 bg-gradient-to-t ${cat.color}`} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
      </div>

      {/* Content — posición absoluta en la parte baja */}
      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 text-white">
        <div className="flex items-center gap-3 mb-3">
          <cat.icon className="w-6 h-6 text-white/90 shrink-0" />
          <h3 className="font-heading text-xl md:text-2xl font-bold">
            {cat.title}
          </h3>
        </div>
        <p className="text-white/90 text-sm md:text-base leading-relaxed">
          {cat.description}
        </p>
      </div>
    </div>
  )
}
