import type { Metadata } from 'next'
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa'

export const metadata: Metadata = {
  title: 'Contact Us | American Paving Charlotte NC',
  description:
    'Contact American Paving for professional paving services in Charlotte NC. Call (704) 771-5109 or fill out our contact form.',
}

export default function ContactPage() {
  return (
    <>
      <section className="pt-40 pb-20 bg-brand-black">
        <div className="container mx-auto px-4 text-center">
          <span className="text-brand-red font-semibold text-sm uppercase tracking-widest">
            Get In Touch
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-white font-heading mt-4 mb-6">
            Contact Us
          </h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Ready to start your project? We&apos;d love to hear from you.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-bold text-brand-black font-heading mb-8">
                Contact Information
              </h2>
              <div className="space-y-6">
                {[
                  { icon: FaPhone, label: 'Phone', content: '(704) 771-5109', href: 'tel:+17047715109' },
                  {
                    icon: FaEnvelope,
                    label: 'Email',
                    content: 'info@americanpavingnc.com',
                    href: 'mailto:info@americanpavingnc.com',
                  },
                  {
                    icon: FaMapMarkerAlt,
                    label: 'Service Area',
                    content: 'Charlotte, NC & Surrounding Areas',
                  },
                  {
                    icon: FaClock,
                    label: 'Business Hours',
                    content: 'Mon – Sat: 7am – 6pm · Sun: Closed',
                  },
                ].map(({ icon: Icon, label, content, href }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-brand-red rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon className="text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-brand-black mb-1">{label}</p>
                      {href ? (
                        <a href={href} className="text-brand-gray hover:text-brand-red transition-colors">
                          {content}
                        </a>
                      ) : (
                        <p className="text-brand-gray">{content}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-brand-black font-heading mb-8">
                Send Us a Message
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
                    Service Needed
                  </label>
                  <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20 transition-colors bg-white">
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
                    Message
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Tell us about your project..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20 transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-brand-red text-white px-10 py-4 rounded-full font-semibold text-lg hover:bg-brand-darkred transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
