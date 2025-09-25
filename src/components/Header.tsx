"use client"

import { Search, User, ShoppingCart, Menu, ChevronDown } from 'lucide-react'
import { useState } from 'react'

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-black text-white">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Mobile menu button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Menu size={24} />
          </button>

          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-2xl font-bold tracking-wider">
              Maison Velora
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="hover:text-pink-300 transition-colors">Más Vendidos</a>
            <a href="#" className="hover:text-pink-300 transition-colors">Sujetadores</a>
            <a href="#" className="hover:text-pink-300 transition-colors">Tops</a>
            <a href="#" className="hover:text-pink-300 transition-colors">Protectores</a>
            <a href="#" className="hover:text-pink-300 transition-colors">Seguimiento</a>
            <a href="#" className="hover:text-pink-300 transition-colors">Únete como Afiliado</a>
          </nav>

          {/* Right side icons */}
          <div className="flex items-center space-x-4">
            {/* Currency selector */}
            <div className="hidden md:flex items-center space-x-1 cursor-pointer">
              <img src="https://flagcdn.com/w20/cl.png" alt="Chile Flag" className="w-5 h-5" />
              <span>CLP $</span>
              <ChevronDown size={16} />
            </div>

            <Search size={20} className="cursor-pointer hover:text-pink-300" />
            <User size={20} className="cursor-pointer hover:text-pink-300" />
            <div className="relative cursor-pointer hover:text-pink-300">
              <ShoppingCart size={20} />
              <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                0
              </span>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-800">
            <nav className="py-4 space-y-4">
              <a href="#" className="block hover:text-pink-300 transition-colors">Más Vendidos</a>
              <a href="#" className="block hover:text-pink-300 transition-colors">Sujetadores</a>
              <a href="#" className="block hover:text-pink-300 transition-colors">Tops</a>
              <a href="#" className="block hover:text-pink-300 transition-colors">Protectores</a>
              <a href="#" className="block hover:text-pink-300 transition-colors">Seguimiento</a>
              <a href="#" className="block hover:text-pink-300 transition-colors">Únete como Afiliado</a>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
