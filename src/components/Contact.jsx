import { MapPin, Clock, Phone, Mail, MessageCircle } from 'lucide-react'

export default function Contact() {
  return (
    <section id="contacto" className="py-24 md:py-32 px-6 md:px-10 bg-cream-dark">
      <div className="w-full max-w-[1280px] mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-amber-600 font-semibold text-sm tracking-[0.2em] uppercase mb-3">
            Encuéntranos
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-green-900 mb-4">
            Ubicación y contacto
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Estamos en el corazón del barrio. Pásate a conocernos o haz tu
            encargo por teléfono o WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Info Cards */}
          <div className="space-y-6">
            {/* Location */}
            <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex gap-5">
              <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center shrink-0">
                <MapPin className="w-7 h-7 text-green-700" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold text-green-900 mb-1">
                  Dirección
                </h3>
                <p className="text-gray-600">
                  Calle del Mercado, 14
                  <br />
                  46001 Valencia, España
                </p>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex gap-5">
              <div className="w-14 h-14 bg-amber-100 rounded-xl flex items-center justify-center shrink-0">
                <Clock className="w-7 h-7 text-amber-600" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold text-green-900 mb-1">
                  Horario
                </h3>
                <div className="text-gray-600 space-y-1">
                  <p>
                    <span className="font-medium text-green-800">Lunes a Viernes:</span>{' '}
                    8:00 – 14:00 / 17:00 – 20:30
                  </p>
                  <p>
                    <span className="font-medium text-green-800">Sábados:</span>{' '}
                    8:00 – 14:30
                  </p>
                  <p>
                    <span className="font-medium text-green-800">Domingos:</span>{' '}
                    Cerrado
                  </p>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex gap-5">
              <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center shrink-0">
                <Phone className="w-7 h-7 text-green-700" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold text-green-900 mb-1">
                  Teléfono
                </h3>
                <p className="text-gray-600">
                  <a
                    href="tel:+34963001234"
                    className="hover:text-amber-600 transition-colors"
                  >
                    +34 963 00 12 34
                  </a>
                </p>
              </div>
            </div>

            {/* Email */}
            <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex gap-5">
              <div className="w-14 h-14 bg-amber-100 rounded-xl flex items-center justify-center shrink-0">
                <Mail className="w-7 h-7 text-amber-600" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold text-green-900 mb-1">
                  Email
                </h3>
                <p className="text-gray-600">
                  <a
                    href="mailto:hola@lahuertadelucia.es"
                    className="hover:text-amber-600 transition-colors"
                  >
                    hola@lahuertadelucia.es
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="relative rounded-3xl overflow-hidden shadow-lg min-h-[400px]">
            <iframe
              title="Ubicación de La Huerta de Lucía"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3080.0!2d-0.377!3d39.473!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMznCsDI4JzIzLjAiTiAwwrAyMic0MC4wIlc!5e0!3m2!1ses!2ses!4v1700000000000"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '400px' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
