import type { Metadata } from 'next'
import Link from 'next/link'
import { areas } from '@/lib/data/areas'
import CTABanner from '@/components/home/CTABanner'
import SectionHeader from '@/components/shared/SectionHeader'
import { FaMapMarkerAlt } from 'react-icons/fa'

export const metadata: Metadata = {
  title: 'Areas Served | American Paving Charlotte NC',
  description:
    'American Paving serves Charlotte NC and surrounding areas. See all locations we serve across the Charlotte metro.',
}

export default function AreasServedPage() {
  return (
    <>
      <section className="pt-40 pb-20 bg-brand-black">
        <div className="container mx-auto px-4 text-center">
          <span className="text-brand-red font-semibold text-sm uppercase tracking-widest">
            Service Area
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-white font-heading mt-4 mb-6">
            Areas We Serve
          </h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Proud to serve Charlotte, NC and the surrounding communities.
          </p>
        </div>
      </section>

      <section className="py-24 bg-brand-lightgray">
        <div className="container mx-auto px-4">
          <SectionHeader
            eyebrow="Service Locations"
            title="Serving the Greater Charlotte Metro Area"
            subtitle="From Charlotte to Rock Hill, we bring professional paving services to your neighborhood."
            centered
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {areas.map((area) => (
              <Link
                key={area.slug}
                href={`/areas-served/${area.slug}`}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="flex items-center gap-3 mb-3">
                  <FaMapMarkerAlt className="text-brand-red text-xl flex-shrink-0" />
                  <h3 className="font-bold text-brand-black font-heading group-hover:text-brand-red transition-colors">
                    {area.city}, {area.state}
                  </h3>
                </div>
                <p className="text-sm text-brand-gray line-clamp-2">{area.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
