import ServiceCard from '@/components/shared/ServiceCard'
import SectionHeader from '@/components/shared/SectionHeader'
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

export default function ServicesGrid() {
  return (
    <section className="py-24 bg-brand-lightgray">
      <div className="container mx-auto px-4">
        <SectionHeader
          eyebrow="What We Do"
          title="Our Paving Services"
          subtitle="From new asphalt installation to repairs and maintenance, we handle all your paving needs with expert craftsmanship."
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
  )
}
