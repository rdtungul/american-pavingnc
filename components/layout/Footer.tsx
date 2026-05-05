import Link from 'next/link'
import Image from 'next/image'
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa'
import { services } from '@/lib/data/services'

export default function Footer() {
  const quickLinks = [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about-us' },
    { label: 'Our Services', href: '/our-services' },
    { label: 'Areas Served', href: '/areas-served' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Contact', href: '/contact' },
    { label: 'Get A Free Estimate', href: '/get-a-free-estimate' },
  ]

  return (
    <footer className="bg-brand-black text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Company Info */}
          <div>
            <Image src="/logo.png" alt="American Paving" width={320} height={100} className="h-28 w-auto mb-6" />
            <p className="text-brand-red font-semibold text-sm mb-6">Charlotte, NC&apos;s Trusted Paving Contractor</p>
            <p className="text-gray-400 leading-relaxed mb-6">
              Serving Charlotte, NC and surrounding areas since 1960. We deliver quality asphalt
              paving, sealcoating, and concrete services with 60+ years of experience.
            </p>
            <div className="space-y-3">
              <a
                href="tel:+17047715109"
                className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors"
              >
                <FaPhone className="text-brand-red flex-shrink-0" />
                (704) 771-5109
              </a>
              <a
                href="mailto:info@americanpavingnc.com"
                className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors"
              >
                <FaEnvelope className="text-brand-red flex-shrink-0" />
                info@americanpavingnc.com
              </a>
              <span className="flex items-start gap-3 text-gray-400">
                <FaMapMarkerAlt className="text-brand-red flex-shrink-0 mt-1" />
                Charlotte, NC &amp; Surrounding Areas
              </span>
              <span className="flex items-start gap-3 text-gray-400">
                <FaClock className="text-brand-red flex-shrink-0 mt-1" />
                Mon–Sat: 7am–6pm
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 font-heading">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-6 font-heading">Our Services</h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/our-services/${service.slug}`}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} American Paving. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm">
            Serving Charlotte, NC &amp; Surrounding Areas | (704) 771-5109
          </p>
        </div>
      </div>
    </footer>
  )
}
