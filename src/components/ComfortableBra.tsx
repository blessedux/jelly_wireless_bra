export function ComfortableBra() {
  return (
    <section className="relative py-20 bg-gray-200 overflow-hidden">
      {/* Background video placeholder */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-400 via-purple-500 to-pink-600 opacity-80">
        <div className="absolute inset-0 bg-black bg-opacity-30"></div>
      </div>
      
      <div className="relative container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl lg:text-6xl font-bold text-white mb-6">
            Conoce el Sujetador Más Cómodo
          </h2>
          <p className="text-xl text-white mb-8">
            Ropa interior moderna y cómoda diseñada para durar. 
            Sistema de soporte Jelly innovador para máxima comodidad y elevación natural.
          </p>
          <button className="bg-white text-gray-900 px-8 py-3 rounded-full font-medium hover:bg-gray-100 transition-colors">
            SABER MÁS
          </button>
        </div>
      </div>
    </section>
  )
}
