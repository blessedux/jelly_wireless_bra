import { Package, Truck, Clock, RotateCcw } from 'lucide-react'

export function Features() {
  const features = [
    {
      icon: Package,
      title: "Envíos a domicilio",
      description: "Envío estándar a domicilio en todos los pedidos, grandes o pequeños – sin condiciones ocultas, garantizado."
    },
    {
      icon: Truck,
      title: "Envío en 24 horas",
      description: "Enviado en 24 horas – garantizado, sin excepciones, incluso fines de semana/temporadas altas, lo respaldamos."
    },
    {
      icon: Clock,
      title: "Envío Retrasado",
      description: "Envío en 24 horas para pedidos en Chile. Si tu pedido se retrasa, contáctanos por $5.000 CLP de compensación."
    },
    {
      icon: RotateCcw,
      title: "Devoluciones fáciles",
      description: "30 días para devolver completamente sin complicaciones, con envío gratuito siempre incluido aquí."
    }
  ]

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon
            return (
              <div key={index} className="text-center">
                <div className="mb-4 flex justify-center">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-md">
                    <IconComponent size={32} className="text-gray-700" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
