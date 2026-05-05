import Image from 'next/image'
import SectionHeader from '@/components/shared/SectionHeader'
import Button from '@/components/shared/Button'
import { FaCheckCircle } from 'react-icons/fa'

const highlights = [
  '60+ years of paving experience',
  'Licensed & insured in NC',
  'Free estimates on all projects',
  'Serving Charlotte metro area',
  'Commercial & residential experts',
  'Quality materials & workmanship',
]

const stats = [
  { number: '60+', label: 'Years in Business' },
  { number: '10k+', label: 'Projects Completed' },
  { number: '5★', label: 'Average Rating' },
  { number: '100%', label: 'Satisfaction Guarantee' },
]

export default function WelcomeSection() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <SectionHeader
              eyebrow="About American Paving"
              title="Charlotte's Trusted Paving Contractor Since 1960"
              subtitle="For over six decades, American Paving has been the go-to paving contractor for homeowners and businesses throughout Charlotte, NC. Our commitment to quality, reliability, and customer satisfaction sets us apart."
            />
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-3 text-brand-gray">
                  <FaCheckCircle className="text-brand-red flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="flex gap-4 flex-wrap">
              <Button href="/about-us" variant="primary">
                Learn About Us
              </Button>
              <Button href="/get-a-free-estimate" variant="outline">
                Free Estimate
              </Button>
            </div>
          </div>

          {/* Image + Stats */}
          <div className="flex flex-col gap-6">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
              <Image
                src="/images/about.jpg"
                alt="American Paving crew laying fresh asphalt"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {stats.map((stat) => (
                <div key={stat.label} className="bg-brand-lightgray rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-brand-red font-heading">{stat.number}</div>
                  <div className="text-xs text-brand-gray font-medium leading-tight mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
