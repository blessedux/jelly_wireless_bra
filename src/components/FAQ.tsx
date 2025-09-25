"use client"

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

export function FAQ() {
  const [openItems, setOpenItems] = useState<Set<number>>(new Set())

  const faqs = [
    {
      id: 1,
      question: "¿Qué hace que los sujetadores Maison Velora sean diferentes de otras marcas?",
      answer: "Los sujetadores Maison Velora cuentan con nuestro innovador Sistema de Soporte Jelly en forma de W con copas moldeadas y tiras de gel para elevación natural. Fabricados con una mezcla suave como mantequilla de 55% Nylon + 45% Spandex para comodidad sin costuras y transpirabilidad."
    },
    {
      id: 2,
      question: "¿Qué telas se utilizan en los sujetadores Maison Velora?",
      answer: "Nuestros sujetadores están elaborados con una mezcla premium de 55% Nylon y 45% Spandex, proporcionando elasticidad excepcional, transpirabilidad y comodidad durante todo el día mientras mantienen la forma y el soporte."
    },
    {
      id: 3,
      question: "¿Cómo encuentro mi talla correcta de sujetador?",
      answer: "Mide tu contorno debajo del busto (talla de banda) y tu contorno completo del busto (talla de copa). La diferencia determina tu talla de copa. Recomendamos subir una talla si tienes senos más llenos para una comodidad óptima."
    },
    {
      id: 4,
      question: "¿Cómo se compara el soporte con los sujetadores con aros?",
      answer: "Nuestro diseño sin aros proporciona excelente soporte a través de construcción estratégica y materiales premium, ofreciendo comodidad sin la incomodidad de los aros mientras mantiene elevación y forma."
    },
    {
      id: 5,
      question: "¿Cómo debo lavar mi sujetador Maison Velora para mantener su calidad?",
      answer: "Lava a mano en agua fría con detergente suave, o usa un ciclo delicado en una bolsa de malla. Seca al aire para mantener la elasticidad y forma. Evita suavizantes de telas y blanqueador."
    }
  ]

  const toggleItem = (id: number) => {
    const newOpenItems = new Set(openItems)
    if (newOpenItems.has(id)) {
      newOpenItems.delete(id)
    } else {
      newOpenItems.add(id)
    }
    setOpenItems(newOpenItems)
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Preguntas Frecuentes
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Navega a través de nuestras consultas comunes para encontrar información sobre nuestros productos.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq) => (
            <div key={faq.id} className="bg-white rounded-lg shadow-sm">
              <button
                onClick={() => toggleItem(faq.id)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <h3 className="text-lg font-medium text-gray-900 pr-4">
                  {faq.question}
                </h3>
                <ChevronDown
                  size={20}
                  className={`text-gray-500 transition-transform ${
                    openItems.has(faq.id) ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openItems.has(faq.id) && (
                <div className="px-6 pb-4">
                  <p className="text-gray-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
