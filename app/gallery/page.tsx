import type { Metadata } from 'next'
import Image from 'next/image'
import CTABanner from '@/components/home/CTABanner'
import SectionHeader from '@/components/shared/SectionHeader'

export const metadata: Metadata = {
  title: 'Gallery | American Paving Charlotte NC',
  description: 'View our portfolio of completed paving projects in Charlotte NC and surrounding areas.',
}

const projects = [
  {
    src: '/images/hero-1.jpg',
    alt: 'Parking lot sealcoating and striping — Charlotte, NC',
    label: 'Parking Lot Sealcoating & Striping',
  },
  {
    src: '/images/hero-2.jpg',
    alt: 'Commercial asphalt paving crew with road roller',
    label: 'Commercial Asphalt Paving',
  },
  {
    src: '/images/hero-3.jpg',
    alt: 'Caterpillar paving machine laying fresh asphalt',
    label: 'Driveway & Road Paving',
  },
  {
    src: '/images/hero-4.jpg',
    alt: 'Smooth asphalt road at night',
    label: 'Asphalt Resurfacing',
  },
  {
    src: '/images/about.jpg',
    alt: 'Steam roller compacting fresh asphalt',
    label: 'Asphalt Compaction',
  },
  {
    src: '/images/services-bg.jpg',
    alt: 'Paving project in progress',
    label: 'Road Paving Project',
  },
]

export default function GalleryPage() {
  return (
    <>
      <section className="pt-40 pb-20 bg-brand-black">
        <div className="container mx-auto px-4 text-center">
          <span className="text-brand-red font-semibold text-sm uppercase tracking-widest">
            Our Work
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-white font-heading mt-4 mb-6">
            Project Gallery
          </h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            See the quality of our work on completed paving projects.
          </p>
        </div>
      </section>

      <section className="py-24 bg-brand-lightgray">
        <div className="container mx-auto px-4">
          <SectionHeader eyebrow="Our Portfolio" title="Recent Paving Projects" centered />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div key={project.src} className="group relative rounded-xl overflow-hidden aspect-video bg-brand-black">
                <Image
                  src={project.src}
                  alt={project.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white font-semibold text-sm">{project.label}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-brand-gray mt-8">
            More photos coming soon. Call us at{' '}
            <a href="tel:+17047715109" className="text-brand-red font-semibold">
              (704) 771-5109
            </a>{' '}
            to see more of our completed projects.
          </p>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
