import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { services, getServiceBySlug } from '@/lib/data/services'
import CTABanner from '@/components/home/CTABanner'
import Button from '@/components/shared/Button'
import { FaCheckCircle } from 'react-icons/fa'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  if (!service) return {}
  return {
    title: service.metaTitle,
    description: service.metaDescription,
  }
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  if (!service) notFound()

  return (
    <>
      <section className="pt-40 pb-20 bg-brand-black">
        <div className="container mx-auto px-4">
          <Link
            href="/our-services"
            className="text-brand-red text-sm font-semibold hover:underline mb-4 inline-block"
          >
            &larr; All Services
          </Link>
          <h1 className="text-4xl md:text-6xl font-bold text-white font-heading mt-2 mb-6 max-w-3xl">
            {service.name}
          </h1>
          <p className="text-xl text-white/70 max-w-2xl">{service.shortDescription}</p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-brand-black font-heading mb-6">
                About Our {service.name} Service
              </h2>
              <p className="text-brand-gray text-lg leading-relaxed mb-8">{service.description}</p>

              <h3 className="text-xl font-bold text-brand-black font-heading mb-4">
                What&apos;s Included
              </h3>
              <ul className="space-y-3 mb-8">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-brand-gray">
                    <FaCheckCircle className="text-brand-red flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Button href="/get-a-free-estimate" variant="primary" size="lg">
                Get A Free Estimate
              </Button>
            </div>

            {/* Sidebar */}
            <div>
              <div className="bg-brand-lightgray rounded-2xl p-8 sticky top-28">
                <h3 className="text-xl font-bold text-brand-black font-heading mb-6">
                  Ready to Get Started?
                </h3>
                <p className="text-brand-gray mb-6">
                  Contact us today for a free, no-obligation estimate on your paving project.
                </p>
                <Button
                  href="/get-a-free-estimate"
                  variant="primary"
                  className="w-full mb-4"
                >
                  Free Estimate
                </Button>
                <a
                  href="tel:+17047715109"
                  className="flex items-center justify-center w-full py-3 rounded-full border-2 border-brand-black text-brand-black font-semibold hover:bg-brand-black hover:text-white transition-colors"
                >
                  (704) 771-5109
                </a>
                <div className="mt-8 pt-8 border-t border-gray-200">
                  <p className="text-sm font-semibold text-brand-black mb-3">Other Services:</p>
                  <ul className="space-y-2">
                    {services
                      .filter((s) => s.slug !== service.slug)
                      .slice(0, 5)
                      .map((s) => (
                        <li key={s.slug}>
                          <Link
                            href={`/our-services/${s.slug}`}
                            className="text-sm text-brand-gray hover:text-brand-red transition-colors"
                          >
                            {s.name}
                          </Link>
                        </li>
                      ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
