'use client'

import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import Image from 'next/image'
import Link from 'next/link'
import 'swiper/css'
import 'swiper/css/pagination'

const slides = [
  {
    title: 'Parking Lot Sealcoating & Striping',
    subtitle: 'Put Our 60+ Years of Experience to Work for You',
    image: '/images/hero-1.jpg',
    alt: 'Freshly sealcoated and striped parking lot',
  },
  {
    title: 'Asphalt Paving',
    subtitle: 'Professional Results on Every Project, Every Time',
    image: '/images/hero-2.jpg',
    alt: 'Asphalt paving crew with road roller at sunrise',
  },
  {
    title: 'Driveway & Road Paving',
    subtitle: 'Quality Asphalt That Lasts 20–30 Years',
    image: '/images/hero-3.jpg',
    alt: 'Caterpillar paving machine laying fresh asphalt',
  },
  {
    title: 'Charlotte\'s Trusted Paving Contractor',
    subtitle: 'Serving Charlotte, NC Since 1960',
    image: '/images/hero-4.jpg',
    alt: 'Smooth asphalt road at night in the city',
  },
]

export default function HeroSlider() {
  return (
    <section className="h-screen relative">
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop
        className="h-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="h-full flex items-center relative overflow-hidden">
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                className="object-cover"
                priority={index === 0}
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-black/60" />

              <div className="relative z-10 container mx-auto px-4">
                <div className="max-w-3xl">
                  <span className="text-brand-red font-semibold text-sm uppercase tracking-widest mb-4 block">
                    Charlotte&apos;s #1 Paving Contractor
                  </span>
                  <h1 className="text-5xl md:text-7xl font-bold text-white font-heading leading-tight mb-6">
                    {slide.title}
                  </h1>
                  <p className="text-xl md:text-2xl text-white/80 mb-10 max-w-xl">{slide.subtitle}</p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link
                      href="/get-a-free-estimate"
                      className="inline-flex items-center justify-center bg-brand-red text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-brand-darkred transition-colors"
                    >
                      Get A Free Estimate
                    </Link>
                    <a
                      href="tel:+17047715109"
                      className="inline-flex items-center justify-center border-2 border-white text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-brand-black transition-colors"
                    >
                      (704) 771-5109
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}
