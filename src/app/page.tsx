import { Header } from '@/components/Header'
import { AnnouncementBar } from '@/components/AnnouncementBar'
import { HeroSection } from '@/components/HeroSection'
import { BestSellers } from '@/components/BestSellers'
import { Features } from '@/components/Features'
import { ComfortableBra } from '@/components/ComfortableBra'
import { DiscoverSection } from '@/components/DiscoverSection'
import { Testimonials } from '@/components/Testimonials'
import { ProductDetail } from '@/components/ProductDetail'
import { BlogPosts } from '@/components/BlogPosts'
import { FAQ } from '@/components/FAQ'
import { Newsletter } from '@/components/Newsletter'
import { Footer } from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <AnnouncementBar />
      <Header />
      <HeroSection />
      <BestSellers />
      <Features />
      <ComfortableBra />
      <DiscoverSection />
      <Testimonials />
      <ProductDetail />
      <BlogPosts />
      <FAQ />
      <Newsletter />
      <Footer />
    </main>
  )
}
