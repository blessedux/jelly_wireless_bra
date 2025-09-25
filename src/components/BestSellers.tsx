"use client"

import { Star, ShoppingBag } from 'lucide-react'
import Image from 'next/image'

export function BestSellers() {
  const products = [
    {
      id: 1,
      name: "Maison Velora Sujetador V-Neck Sin Aros - Comodidad y Elevación para Mujeres (VB)",
      rating: 4.5,
      reviews: 285,
      originalPrice: 29990,
      salePrice: 21970,
      savings: 8020,
      image: "/prod1.png",
      colors: ['black', 'beige', 'pink', 'brown', 'white'],
      additionalColors: 1
    },
    {
      id: 2,
      name: "Maison Velora Sujetador Sin Aros Twilight - Comodidad y Elevación para Mujeres (TB)",
      rating: 4.5,
      reviews: 261,
      originalPrice: 25990,
      salePrice: 20990,
      savings: 5000,
      image: "/prod2.png",
      colors: ['white', 'black', 'pink', 'brown'],
      additionalColors: 1
    },
    {
      id: 3,
      name: "Maison Velora Sujetador Sin Aros High - Comodidad y Elevación para Mujeres (HB)",
      rating: 4.5,
      reviews: 111,
      originalPrice: 29990,
      salePrice: 22970,
      savings: 7020,
      image: "/prod1.png",
      colors: ['black', 'beige', 'pink', 'white', 'gray'],
      additionalColors: 0
    },
    {
      id: 4,
      name: "Maison Velora Sujetador Sin Aros con Encaje - Comodidad y Elevación para Mujeres (LB)",
      rating: 4.5,
      reviews: 131,
      originalPrice: 29990,
      salePrice: 20950,
      savings: 9040,
      image: "/prod2.png",
      colors: ['nude', 'black', 'white', 'pink'],
      additionalColors: 0
    }
  ]

  const StarRating = ({ rating, reviews }: { rating: number, reviews: number }) => {
    return (
      <div className="flex items-center space-x-1">
        <div className="flex">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              size={14}
              className={`${
                star <= rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
              }`}
            />
          ))}
        </div>
        <span className="text-sm text-gray-600">({reviews})</span>
      </div>
    )
  }

  const ColorSwatch = ({ color }: { color: string }) => {
    const colorMap: Record<string, string> = {
      black: 'bg-black',
      white: 'bg-white border border-gray-300',
      beige: 'bg-amber-100',
      pink: 'bg-pink-300',
      brown: 'bg-amber-800',
      nude: 'bg-rose-200',
      gray: 'bg-gray-400'
    }

    return (
      <div className={`w-5 h-5 rounded-full ${colorMap[color] || 'bg-gray-300'} cursor-pointer hover:scale-110 transition-transform`} />
    )
  }

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Más Vendidos</h2>
          <button className="text-gray-600 hover:text-gray-900">
            <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="relative bg-gray-50 rounded-lg overflow-hidden mb-4">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={300}
                  height={320}
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                  placeholder="blur"
                  blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                />

                {/* Save badge */}
                <div className="absolute top-4 left-4 bg-red-500 text-white px-2 py-1 text-xs font-bold rounded">
                  AHORRA ${product.savings.toLocaleString('es-CL')}
                </div>

                {/* Quick add button */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="bg-black text-white p-3 rounded-full hover:bg-gray-800">
                    <ShoppingBag size={20} />
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-medium text-gray-900 line-clamp-2 leading-tight">
                  {product.name}
                </h3>

                <StarRating rating={product.rating} reviews={product.reviews} />

                <div className="flex items-center space-x-2">
                  <span className="text-lg font-bold text-gray-900">
                    ${product.salePrice.toLocaleString('es-CL')}
                  </span>
                  <span className="text-sm text-gray-500 line-through">
                    ${product.originalPrice.toLocaleString('es-CL')}
                  </span>
                </div>

                <div className="flex items-center space-x-2">
                  {product.colors.map((color, index) => (
                    <ColorSwatch key={index} color={color} />
                  ))}
                  {product.additionalColors > 0 && (
                    <span className="text-sm text-gray-600">+{product.additionalColors}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
