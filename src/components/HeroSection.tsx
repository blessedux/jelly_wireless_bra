"use client"

import { useState, useEffect } from 'react'

export function HeroSection() {
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0)
  
  const titles = [
    "El único jelly wireless bra en Chile",
    "Cómodo todo el día, sin aros que aprieten",
    "Elevación natural, soporte perfecto"
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTitleIndex((prevIndex) => (prevIndex + 1) % titles.length)
    }, 6000) // Change title every 6 seconds

    return () => clearInterval(interval)
  }, [titles.length])

  return (
    <section className="relative min-h-[500px] flex items-center overflow-hidden">
      {/* Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src="https://res.cloudinary.com/dezm9avsj/video/upload/v1758765256/bra2_yx4awe.mp4" type="video/mp4" />
      </video>
      
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black bg-opacity-40 z-10"></div>
      
      {/* Content */}
      <div className="container mx-auto px-4 relative z-20">
        <div className="max-w-2xl">
          <div className="relative h-24 lg:h-32 overflow-hidden">
            {titles.map((title, index) => (
              <h1
                key={index}
                className={`absolute top-0 left-0 text-4xl lg:text-6xl font-bold text-white mb-8 transition-all duration-1000 ease-in-out ${
                  currentTitleIndex === index
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
              >
                {title}
              </h1>
            ))}
          </div>
          <button className="bg-white text-black mt-12 px-8 py-3 rounded-full hover:bg-gray-100 transition-colors font-medium">
            Descubre Nuestro Producto
          </button>
        </div>
      </div>
    </section>
  )
}
