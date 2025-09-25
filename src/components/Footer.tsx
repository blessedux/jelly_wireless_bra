import { Facebook, Instagram, Youtube } from 'lucide-react'

export function Footer() {
  const customerServiceLinks = [
    "Contáctanos",
    "Envíos",
    "Devoluciones y Cambios",
    "Pagos"
  ]

  const aboutUsLinks = [
    "Nuestra Historia",
    "Sostenibilidad",
    "Política de Privacidad",
    "Términos de Servicio"
  ]

  const helpLinks = [
    "Guía de Tallas",
    "Preguntas Frecuentes",
    "Seguimiento de Pedidos"
  ]

  const paymentIcons = [
    "https://ext.same-assets.com/792329218/709818578.svg" // Payment icons sprite
  ]

  return (
    <footer className="bg-black text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Customer Service */}
          <div>
            <h3 className="font-bold text-lg mb-4">Servicio al Cliente</h3>
            <ul className="space-y-2">
              {customerServiceLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* About Us */}
          <div>
            <h3 className="font-bold text-lg mb-4">Acerca de Nosotros</h3>
            <ul className="space-y-2">
              {aboutUsLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h3 className="font-bold text-lg mb-4">Ayuda</h3>
            <ul className="space-y-2">
              {helpLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <div className="mb-6">
              <h1 className="text-2xl font-bold tracking-wider mb-4">
                Maison Velora
              </h1>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-4">Ponte en Contacto</h3>
              <div className="space-y-2 text-gray-300">
                <p>¡Estamos aquí para ayudarte!</p>
                <p>Email: support@maisonvelora.com</p>
                <p>Estamos disponibles Lun-Dom 9:00am-5:00pm CLT.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            {/* Country selector */}
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <img src="https://flagcdn.com/w20/cl.png" alt="Chile Flag" className="w-5 h-5" />
              <span>Chile (CLP $)</span>
            </div>

            {/* Social icons */}
            <div className="flex space-x-4 mb-4 md:mb-0">
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                <Facebook size={24} />
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                <Instagram size={24} />
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                <Youtube size={24} />
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-.88-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43V7.56a8.16 8.16 0 004.77 1.2v-3.44a4.85 4.85 0 01-1-.63z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Payment icons */}
          <div className="flex justify-center space-x-2 mt-6">
            {/* Payment method icons */}
            <div className="flex space-x-2">
              <div className="bg-blue-600 text-white px-2 py-1 rounded text-xs">AMEX</div>
              <div className="bg-gray-800 text-white px-2 py-1 rounded text-xs">Apple Pay</div>
              <div className="bg-blue-500 text-white px-2 py-1 rounded text-xs">Diners</div>
              <div className="bg-orange-500 text-white px-2 py-1 rounded text-xs">Discover</div>
              <div className="bg-blue-600 text-white px-2 py-1 rounded text-xs">Google Pay</div>
              <div className="bg-red-600 text-white px-2 py-1 rounded text-xs">Mastercard</div>
              <div className="bg-blue-600 text-white px-2 py-1 rounded text-xs">PayPal</div>
              <div className="bg-purple-600 text-white px-2 py-1 rounded text-xs">Shop Pay</div>
              <div className="bg-blue-700 text-white px-2 py-1 rounded text-xs">Visa</div>
            </div>
          </div>

          {/* Copyright */}
          <div className="text-center mt-6 text-gray-400 text-sm">
            © 2025 Maison Velora, Powered by Shopify
          </div>
        </div>
      </div>
    </footer>
  )
}
