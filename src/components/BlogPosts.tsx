import Image from 'next/image'

export function BlogPosts() {
  const posts = [
    {
      id: 1,
      title: "Cómo Medir la Talla de Sujetador en Casa (Guía de Tallas—¡Salta la Tienda!)",
      date: "24 de Septiembre, 2025",
      comments: 0,
      image: "/prod1.png"
    },
    {
      id: 2,
      title: "Por Qué Te Duele el Sujetador: 4 Soluciones para Mujeres Cansadas de Rozaduras y Apretón",
      date: "23 de Septiembre, 2025",
      comments: 0,
      image: "/prod2.png"
    },
    {
      id: 3,
      title: "Cómo Almacenar Protectores: Los Mejores Consejos para Mantenerlos Pegajosos y Reutilizables",
      date: "19 de Septiembre, 2025",
      comments: 0,
      image: "/prod1.png"
    }
  ]

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-4xl font-bold text-gray-900">Artículos del Blog</h2>
          <button className="flex items-center text-gray-600 hover:text-gray-900 transition-colors">
            <span className="mr-2">VER TODOS</span>
            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article key={post.id} className="group cursor-pointer">
              <div className="bg-gray-100 rounded-lg overflow-hidden mb-4">
                <Image
                  src={post.image}
                  alt={post.title}
                  width={400}
                  height={192}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  placeholder="blur"
                  blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                />
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-4 leading-tight group-hover:text-gray-700 transition-colors">
                {post.title}
              </h3>

              <div className="flex items-center text-sm text-gray-600 space-x-4">
                <span>{post.date}</span>
                <span>{post.comments} comentarios</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
