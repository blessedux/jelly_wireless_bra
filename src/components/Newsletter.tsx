"use client"

import { useState } from 'react'
import { Mail } from 'lucide-react'

export function Newsletter() {
  const [email, setEmail] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle newsletter signup
    console.log('Newsletter signup:', email)
    setEmail('')
  }

  return (
    <section className="py-20 bg-pink-200">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="mb-6">
            <Mail size={48} className="mx-auto text-gray-700 mb-4" />
          </div>

          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Únete a Nuestro Boletín y
          </h2>

          <p className="text-gray-700 mb-8 text-lg">
            Ingresa tu email abajo para ser el primero en saber sobre nuevas colecciones y lanzamientos de productos.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="E-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 px-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400"
            />
            <button
              type="submit"
              className="bg-black text-white px-8 py-3 rounded-full font-medium hover:bg-gray-800 transition-colors whitespace-nowrap"
            >
              SUSCRIBIRSE
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
