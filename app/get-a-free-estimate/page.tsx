import type { Metadata } from 'next'
import { FaCheckCircle, FaPhone } from 'react-icons/fa'

export const metadata: Metadata = {
  title: 'Get A Free Estimate | American Paving Charlotte NC',
  description:
    'Request a free paving estimate from American Paving in Charlotte NC. Fast response, no obligation.',
}

export default function EstimatePage() {
  return (
    <>
      <section className="pt-40 pb-20 bg-brand-black">
        <div className="container mx-auto px-4 text-center">
          <span className="text-brand-red font-semibold text-sm uppercase tracking-widest">
            No Obligation
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-white font-heading mt-4 mb-6">
            Get A Free Estimate
          </h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Fill out the form below and we&apos;ll get back to you within 24 hours.
          </p>
        </div>
      </section>

      <section className="py-24 bg-brand-lightgray">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Benefits */}
            <div>
              <h2 className="text-2xl font-bold text-brand-black font-heading mb-6">
                Why Request An Estimate?
              </h2>
              <ul className="space-y-4 mb-8">
                {[
                  '100% free, no obligation',
                  'Fast response within 24 hours',
                  'Detailed written quote',
                  'No hidden fees',
                  '60+ years of experience',
                  'Licensed & insured',
                ].map((benefit) => (
                  <li key={benefit} className="flex items-center gap-3 text-brand-gray">
                    <FaCheckCircle className="text-brand-red flex-shrink-0" />
                    {benefit}
                  </li>
                ))}
              </ul>
              <div className="bg-brand-red rounded-2xl p-6 text-white">
                <p className="font-bold text-lg mb-2">Prefer to call?</p>
                <a
                  href="tel:+17047715109"
                  className="flex items-center gap-2 text-xl font-bold hover:underline"
                >
                  <FaPhone />
                  (704) 771-5109
                </a>
                <p className="text-white/80 text-sm mt-2">Mon–Sat: 7am–6pm</p>
              </div>
            </div>

            {/* Estimate Form */}
            <div className="lg:col-span-2 bg-white rounded-2xl p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-brand-black font-heading mb-6">
                Request Your Free Estimate
              </h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-brand-black mb-2">
                      First Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="John"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-brand-black mb-2">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Smith"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20 transition-colors"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-brand-black mb-2">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="(704) 555-0000"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-brand-black mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="john@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20 transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-brand-black mb-2">
                    Property Address
                  </label>
                  <input
                    type="text"
                    placeholder="123 Main St, Charlotte NC"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-brand-black mb-2">
                    Service Needed *
                  </label>
                  <select
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20 transition-colors bg-white"
                  >
                    <option value="">Select a service...</option>
                    <option>Asphalt Paving</option>
                    <option>Sealcoating</option>
                    <option>Residential Paving</option>
                    <option>Driveway Repair</option>
                    <option>Asphalt Patching</option>
                    <option>Parking Lot Paving</option>
                    <option>Concrete Services</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-brand-black mb-2">
                    Project Type
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {['Residential', 'Commercial', 'New Installation', 'Repair/Maintenance'].map(
                      (type) => (
                        <label key={type} className="flex items-center gap-3 cursor-pointer">
                          <input type="checkbox" className="accent-brand-red" />
                          <span className="text-brand-gray">{type}</span>
                        </label>
                      )
                    )}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-brand-black mb-2">
                    Project Details
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your project (approximate size, current condition, timeline, etc.)"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20 transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-brand-red text-white px-10 py-4 rounded-full font-semibold text-lg hover:bg-brand-darkred transition-colors"
                >
                  Request My Free Estimate
                </button>
                <p className="text-center text-sm text-brand-gray">
                  By submitting, you agree to be contacted about your paving project. We never share
                  your information.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
