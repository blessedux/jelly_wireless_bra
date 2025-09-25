import { Star } from 'lucide-react'

export function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "wmclaren",
      avatar: "https://ext.same-assets.com/792329218/3978071119.jpeg",
      rating: 5,
      title: "Testimonio",
      content: "¡Es súper cómodo y mantiene las chicas en su lugar exactamente como quieres! Puedo usarlo todo el día sin querer quitármelo. ¡Necesito pedir más!"
    },
    {
      id: 2,
      name: "Freda Godron",
      avatar: "https://ext.same-assets.com/792329218/3993038241.jpeg",
      rating: 5,
      title: "Testimonio",
      content: "Me encanta este sujetador, pero lo pedí una talla muy grande, así que pediré otro pequeño. Tan cómodo... exactamente lo que estaba buscando"
    },
    {
      id: 3,
      name: "Mary Tijerina",
      avatar: "https://ext.same-assets.com/792329218/3991038437.jpeg",
      rating: 5,
      title: "Testimonio",
      content: "Excelente sujetador, me encanta. Necesito otro más. Calidad del producto:"
    }
  ]

  const StarRating = ({ rating }: { rating: number }) => {
    return (
      <div className="flex mb-4">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={20}
            className={`${
              star <= rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    )
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-sm text-gray-600 font-medium mb-2">TESTIMONIOS</p>
          <h2 className="text-4xl font-bold text-gray-900">
            ¿Qué dicen nuestros clientes?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-white p-6 rounded-lg shadow-sm">
              <StarRating rating={testimonial.rating} />

              <h3 className="font-bold text-gray-900 mb-3">
                {testimonial.title}
              </h3>

              <p className="text-gray-600 mb-6 leading-relaxed">
                {testimonial.content}
              </p>

              <div className="flex items-center">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full mr-3 object-cover"
                />
                <span className="font-medium text-gray-900">
                  {testimonial.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
