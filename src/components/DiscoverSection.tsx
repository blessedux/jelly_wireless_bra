export function DiscoverSection() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Image */}
          <div className="lg:w-1/2">
            <img
              src="https://ext.same-assets.com/792329218/234843081.jpeg"
              alt="Woman wearing pink wireless bra"
              className="w-full h-auto rounded-lg"
            />
          </div>

          {/* Content */}
          <div className="lg:w-1/2">
            <div className="max-w-md">
              <p className="text-sm text-gray-600 font-medium mb-2">
                SOPORTE PERFECTO, AJUSTE PERFECTO
              </p>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Descubre la Moda Maison Velora
              </h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Diseñado perfectamente para comodidad durante todo el día, ofreciendo soporte suave y un ajuste suave e invisible que se mueve contigo sin esfuerzo.
              </p>
              <button className="bg-black text-white px-8 py-3 rounded-full font-medium hover:bg-gray-800 transition-colors">
                COMPRAR AHORA
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
