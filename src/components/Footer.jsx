import { Leaf, Instagram, Facebook } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-green-950 text-green-100/60 py-16 px-6 md:px-10">
      <div className="w-full max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Leaf className="w-6 h-6 text-amber-400" />
              <span className="font-heading text-xl font-bold text-white">
                La Huerta de Lucía
              </span>
            </div>
            <p className="text-sm leading-relaxed max-w-sm">
              Frutas y verduras frescas de proximidad. Del campo a tu mesa,
              cada día, con la calidad y el cariño de siempre.
            </p>
            <div className="flex gap-4 mt-6">
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-amber-500 hover:text-white transition-all"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-amber-500 hover:text-white transition-all"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-bold text-white mb-4">
              Enlaces rápidos
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'Inicio', href: '#inicio' },
                { label: 'Productos', href: '#productos' },
                { label: 'Sobre nosotros', href: '#nosotros' },
                { label: 'Contacto', href: '#contacto' },
                { label: 'Hacer encargo', href: '#encargo' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm hover:text-amber-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Summary */}
          <div>
            <h4 className="font-heading text-lg font-bold text-white mb-4">
              Contacto
            </h4>
            <ul className="space-y-3 text-sm">
              <li>Calle del Mercado, 14</li>
              <li>46001 Valencia, España</li>
              <li>
                <a
                  href="tel:+34963001234"
                  className="hover:text-amber-400 transition-colors"
                >
                  +34 963 00 12 34
                </a>
              </li>
              <li>
                <a
                  href="mailto:hola@lahuertadelucia.es"
                  className="hover:text-amber-400 transition-colors"
                >
                  hola@lahuertadelucia.es
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs">
            &copy; {currentYear} La Huerta de Lucía. Todos los derechos
            reservados.
          </p>
          <p className="text-xs">
            Javier Martin Arconada 
          </p>
        </div>
      </div>
    </footer>
  )
}
