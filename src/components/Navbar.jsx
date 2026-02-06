import { useState, useEffect } from 'react'
import { Menu, X, Leaf } from 'lucide-react'

const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Productos', href: '#productos' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md py-3'
          : 'bg-green-950/60 backdrop-blur-sm py-5'
      }`}
    >
      <div className="w-full max-w-[1280px] mx-auto px-6 md:px-10 flex items-center justify-between">
        {/* Logo */}
        <a href="#inicio" className="flex items-center gap-2 group shrink-0">
          <Leaf
            className={`w-7 h-7 transition-colors ${
              scrolled ? 'text-green-700' : 'text-green-100'
            } group-hover:text-amber-500`}
          />
          <span
            className={`font-heading text-lg md:text-xl font-bold tracking-tight transition-colors ${
              scrolled ? 'text-green-900' : 'text-white'
            }`}
          >
            La Huerta de Lucía
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors whitespace-nowrap hover:text-amber-500 ${
                scrolled ? 'text-green-900' : 'text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#encargo"
            className="bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all hover:shadow-lg whitespace-nowrap"
          >
            Hacer Encargo
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className={`md:hidden transition-colors ${
            scrolled ? 'text-green-900' : 'text-white'
          }`}
          aria-label="Abrir menú"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-white shadow-lg transition-all duration-300 overflow-hidden ${
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-6 py-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-green-900 font-medium hover:text-amber-500 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#encargo"
            onClick={() => setOpen(false)}
            className="bg-amber-500 hover:bg-amber-600 text-white font-semibold px-5 py-2.5 rounded-full text-center transition-all"
          >
            Hacer Encargo
          </a>
        </div>
      </div>
    </nav>
  )
}
