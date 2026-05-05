import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { areas, getAreaBySlug } from '@/lib/data/areas'
import { services } from '@/lib/data/services'
import CTABanner from '@/components/home/CTABanner'
import Button from '@/components/shared/Button'
import { FaCheckCircle } from 'react-icons/fa'

interface Props {
  params: Promise<{ city: string }>
}

export async function generateStaticParams() {
  return areas.map((a) => ({ city: a.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city } = await params
  const area = getAreaBySlug(city)
  if (!area) return {}
  return {
    title: area.metaTitle,
    description: area.metaDescription,
  }
}

export default async function CityPage({ params }: Props) {
  const { city } = await params
  const area = getAreaBySlug(city)
  if (!area) notFound()

  return (
    <>
      <section className="pt-40 pb-20 bg-brand-black">
        <div className="container mx-auto px-4">
          <Link
            href="/areas-served"
            className="text-brand-red text-sm font-semibold hover:underline mb-4 inline-block"
          >
            &larr; All Areas
          </Link>
          <h1 className="text-4xl md:text-6xl font-bold text-white font-heading mt-2 mb-6 max-w-3xl">
            Paving Contractor in {area.city}, {area.state}
          </h1>
          <p className="text-xl text-white/70 max-w-2xl">{area.description}</p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-brand-black font-heading mb-6">
                Quality Paving Services in {area.city}
              </h2>
              <p className="text-brand-gray text-lg leading-relaxed mb-8">
                American Paving is proud to serve {area.city}, {area.state} with professional
                asphalt paving, sealcoating, and concrete services. Our experienced team delivers
                quality results on every project, whether it&apos;s a residential driveway or a
                large commercial parking lot.
              </p>

              <h3 className="text-xl font-bold text-brand-black font-heading mb-4">
                Services Available in {area.city}
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {services.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/our-services/${service.slug}`}
                      className="flex items-center gap-3 text-brand-gray hover:text-brand-red transition-colors"
                    >
                      <FaCheckCircle className="text-brand-red flex-shrink-0" />
                      {service.name}
                    </Link>
                  </li>
                ))}
              </ul>

              <Button href="/get-a-free-estimate" variant="primary" size="lg">
                Get A Free Estimate in {area.city}
              </Button>
            </div>

            <div>
              <div className="bg-brand-lightgray rounded-2xl p-8 sticky top-28">
                <h3 className="text-xl font-bold text-brand-black font-heading mb-6">
                  Serving {area.city}?
                </h3>
                <p className="text-brand-gray mb-6">
                  Call or contact us online for a free estimate.
                </p>
                <Button href="/get-a-free-estimate" variant="primary" className="w-full mb-4">
                  Free Estimate
                </Button>
                <a
                  href="tel:+17047715109"
                  className="flex items-center justify-center w-full py-3 rounded-full border-2 border-brand-black text-brand-black font-semibold hover:bg-brand-black hover:text-white transition-colors"
                >
                  (704) 771-5109
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
