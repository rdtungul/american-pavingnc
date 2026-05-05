import Link from 'next/link'
import { FaPhone } from 'react-icons/fa'

export default function CTABanner() {
  return (
    <section className="bg-brand-red py-16">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white font-heading mb-2">
              Ready for a Free Estimate?
            </h2>
            <p className="text-white/80 text-lg">
              Contact us today and get a no-obligation quote on your project.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 flex-shrink-0">
            <a
              href="tel:+17047715109"
              className="flex items-center justify-center gap-3 bg-white text-brand-red px-8 py-4 rounded-full font-bold text-lg hover:bg-brand-lightgray transition-colors"
            >
              <FaPhone />
              (704) 771-5109
            </a>
            <Link
              href="/get-a-free-estimate"
              className="flex items-center justify-center border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-brand-red transition-colors"
            >
              Get Estimate Online
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
