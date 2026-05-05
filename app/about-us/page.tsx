import type { Metadata } from 'next'
import SectionHeader from '@/components/shared/SectionHeader'
import CTABanner from '@/components/home/CTABanner'
import Button from '@/components/shared/Button'
import { FaCheckCircle } from 'react-icons/fa'

export const metadata: Metadata = {
  title: 'About Us | American Paving Charlotte NC',
  description:
    "Learn about American Paving — Charlotte NC's trusted paving contractor since 1960 with 60+ years of experience.",
}

export default function AboutPage() {
  return (
    <>
      <section className="pt-40 pb-20 bg-brand-black">
        <div className="container mx-auto px-4 text-center">
          <span className="text-brand-red font-semibold text-sm uppercase tracking-widest">
            Our Story
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-white font-heading mt-4 mb-6">
            About American Paving
          </h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Charlotte&apos;s trusted paving contractor since 1960.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeader
                eyebrow="Our History"
                title="Over 60 Years of Paving Excellence"
                subtitle="Founded in 1960, American Paving has grown from a small local operation to Charlotte's most trusted paving contractor. Through decades of craftsmanship, we've never wavered from our commitment to quality."
              />
              <p className="text-brand-gray leading-relaxed mb-6">
                What started as a family business paving neighborhood driveways has evolved into a
                full-service commercial and residential paving company. Through the decades, we've
                built thousands of driveways, parking lots, and roadways across the Charlotte metro
                area.
              </p>
              <p className="text-brand-gray leading-relaxed mb-8">
                Our team of experienced professionals brings decades of combined expertise to every
                project, no matter the size. From a simple driveway repair to a large commercial
                parking lot, you can count on American Paving to deliver.
              </p>
              <Button href="/get-a-free-estimate" variant="primary" size="lg">
                Get A Free Estimate
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-6">
              {[
                { number: '1960', label: 'Year Founded' },
                { number: '60+', label: 'Years in Business' },
                { number: '10,000+', label: 'Projects Completed' },
                { number: '100%', label: 'Client Satisfaction' },
              ].map((stat) => (
                <div key={stat.label} className="bg-brand-lightgray rounded-2xl p-8 text-center">
                  <div className="text-3xl md:text-4xl font-bold text-brand-red font-heading mb-2">
                    {stat.number}
                  </div>
                  <div className="text-brand-gray font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-brand-lightgray">
        <div className="container mx-auto px-4">
          <SectionHeader eyebrow="Our Values" title="What Drives Us Every Day" centered />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Quality First',
                description:
                  'We use only premium materials and proven techniques to ensure your pavement lasts for decades, not just years.',
              },
              {
                title: 'Honest Communication',
                description:
                  'No surprises, no hidden fees. We explain exactly what needs to be done and why, so you can make informed decisions.',
              },
              {
                title: 'Community Commitment',
                description:
                  "As a local Charlotte business, we're invested in our community. We treat your property like it's our own.",
              },
            ].map((value) => (
              <div key={value.title} className="bg-white rounded-2xl p-8">
                <FaCheckCircle className="text-brand-red text-3xl mb-4" />
                <h3 className="text-xl font-bold text-brand-black font-heading mb-3">
                  {value.title}
                </h3>
                <p className="text-brand-gray leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
