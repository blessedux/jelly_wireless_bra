"use client"

import { useState } from 'react'
import { Star, Plus, Minus, ShoppingCart } from 'lucide-react'
import Image from 'next/image'

export function ProductDetail() {
  const [selectedSize, setSelectedSize] = useState('S')
  const [quantity, setQuantity] = useState(1)
  const [selectedColor, setSelectedColor] = useState('Black')

  const product = {
    brand: "Maison Velora",
    name: "Maison Velora Sujetador V-Neck Sin Aros - Comodidad y Elevación para Mujeres (VB)",
    rating: 4.5,
    reviews: 285,
    originalPrice: 29990,
    salePrice: 21970,
    savings: 8020,
    colors: [
      { name: 'Negro', color: 'bg-black' },
      { name: 'Beige', color: 'bg-amber-100' },
      { name: 'Rosa', color: 'bg-pink-300' },
      { name: 'Marrón', color: 'bg-amber-800' },
      { name: 'Blanco', color: 'bg-white border border-gray-300' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    mainImage: "/prod1.png",
    thumbnails: [
      "/prod1.png",
      "/prod2.png",
      "/prod1.png",
      "/prod2.png"
    ]
  }

  const StarRating = ({ rating, reviews }: { rating: number, reviews: number }) => {
    return (
      <div className="flex items-center space-x-2">
        <div className="flex">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              size={16}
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

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        {/* Brand intro */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Sujetador Maison Velora
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            El nuevo estándar para soporte sin aros y comodidad. Es un bestseller por una razón. 
            Sistema de soporte Jelly innovador para máxima comodidad y elevación natural.
          </p>
        </div>

        {/* Product images showcase */}
        <div className="mb-16 flex justify-center">
          <Image
            src="/prod1.png"
            alt="Product showcase"
            width={800}
            height={400}
            className="max-w-2xl w-full h-auto"
            placeholder="blur"
            blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
          />
        </div>

        {/* Product detail */}
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Image gallery */}
          <div className="lg:w-1/2">
            <div className="flex">
              {/* Thumbnails */}
              <div className="flex flex-col space-y-4 mr-4">
                {product.thumbnails.map((thumb, index) => (
                  <Image
                    key={index}
                    src={thumb}
                    alt={`Product view ${index + 1}`}
                    width={64}
                    height={64}
                    className="w-16 h-16 object-cover rounded cursor-pointer border-2 border-transparent hover:border-gray-300"
                    placeholder="blur"
                    blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                  />
                ))}
              </div>

              {/* Main image */}
              <div className="flex-1">
                <Image
                  src={product.mainImage}
                  alt={product.name}
                  width={500}
                  height={600}
                  className="w-full h-auto object-cover rounded-lg"
                  placeholder="blur"
                  blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                />
              </div>
            </div>
          </div>

          {/* Product info */}
          <div className="lg:w-1/2">
            <p className="text-sm text-gray-600 mb-2">{product.brand}</p>
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
              {product.name}
            </h1>

            <StarRating rating={product.rating} reviews={product.reviews} />

            <button className="text-blue-600 text-sm mt-2 mb-6 underline">
              Ver detalles completos
            </button>

            <div className="flex items-center space-x-3 mb-6">
              <span className="text-2xl font-bold text-gray-900">
                ${product.salePrice.toLocaleString('es-CL')}
              </span>
              <span className="text-lg text-gray-500 line-through">
                ${product.originalPrice.toLocaleString('es-CL')}
              </span>
              <span className="bg-red-500 text-white px-2 py-1 text-xs font-bold rounded">
                AHORRA ${product.savings.toLocaleString('es-CL')}
              </span>
            </div>

            {/* Color selection */}
            <div className="mb-6">
              <p className="font-medium text-gray-900 mb-3">
                COLOR: <span className="font-normal">{selectedColor}</span>
              </p>
              <div className="flex space-x-2">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    className={`w-8 h-8 rounded-full ${color.color} border-2 ${
                      selectedColor === color.name ? 'border-gray-900' : 'border-gray-300'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Size selection */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <p className="font-medium text-gray-900">TALLA</p>
                <button className="text-sm text-blue-600 underline">Guía de tallas</button>
              </div>
              <select
                value={selectedSize}
                onChange={(e) => setSelectedSize(e.target.value)}
                className="w-full border border-gray-300 rounded px-3 py-2"
              >
                {product.sizes.map((size) => (
                  <option key={size} value={size}>{size}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center space-x-2 mb-2">
              <span className="w-3 h-3 bg-green-500 rounded-full"></span>
              <span className="text-sm text-green-600">En stock</span>
            </div>

            {/* Quantity */}
            <div className="mb-6">
              <p className="font-medium text-gray-900 mb-3">CANTIDAD</p>
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 border border-gray-300 rounded"
                >
                  <Minus size={16} />
                </button>
                <span className="px-4 py-2 border border-gray-300 rounded min-w-[50px] text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2 border border-gray-300 rounded"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* Action buttons */}
            <div className="space-y-4">
              <button className="w-full bg-pink-200 text-gray-800 py-3 rounded-full font-medium hover:bg-pink-300 transition-colors">
                AÑADIR AL CARRITO
              </button>
              <button className="w-full bg-purple-600 text-white py-3 rounded-full font-medium hover:bg-purple-700 transition-colors">
                Comprar con Shop Pay
              </button>
              <button className="w-full text-gray-600 underline">
                Más opciones de pago
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
