import type { Metadata } from 'next'
import SectionHeader from '@/components/shared/SectionHeader'
import ServiceCard from '@/components/shared/ServiceCard'
import CTABanner from '@/components/home/CTABanner'
import { services } from '@/lib/data/services'
import {
  FaRoad,
  FaShieldAlt,
  FaHome,
  FaCar,
  FaTools,
  FaHammer,
  FaParking,
  FaCube,
} from 'react-icons/fa'
import { IconType } from 'react-icons'

export const metadata: Metadata = {
  title: 'Our Services | American Paving Charlotte NC',
  description:
    "Explore all paving services from American Paving — Charlotte NC's trusted contractor. Asphalt paving, sealcoating, repairs, and more.",
}

const iconMap: Record<string, IconType> = {
  FaRoad,
  FaShieldAlt,
  FaHome,
  FaCar,
  FaTools,
  FaHammer,
  FaParking,
  FaCube,
}

export default function ServicesPage() {
  return (
    <>
      <section className="pt-40 pb-20 bg-brand-black">
        <div className="container mx-auto px-4 text-center">
          <span className="text-brand-red font-semibold text-sm uppercase tracking-widest">
            What We Do
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-white font-heading mt-4 mb-6">
            Our Paving Services
          </h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            From new asphalt installation to repairs and maintenance — we do it all.
          </p>
        </div>
      </section>

      <section className="py-24 bg-brand-lightgray">
        <div className="container mx-auto px-4">
          <SectionHeader
            eyebrow="Complete Paving Solutions"
            title="Everything You Need for Your Pavement"
            subtitle="Licensed, insured, and experienced. Whatever your paving project, we have the expertise to get it done right."
            centered
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {services.map((service) => (
              <ServiceCard
                key={service.slug}
                name={service.name}
                description={service.shortDescription}
                href={`/our-services/${service.slug}`}
                icon={iconMap[service.icon] || FaRoad}
              />
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
