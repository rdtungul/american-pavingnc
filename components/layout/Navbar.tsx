'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Dialog, DialogPanel } from '@headlessui/react'
import { HiMenu, HiX } from 'react-icons/hi'
import { FaChevronDown, FaPhone } from 'react-icons/fa'
import { services } from '@/lib/data/services'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about-us' },
    { label: 'Areas Served', href: '/areas-served' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Contact', href: '/contact' },
  ]

  const linkClass = scrolled
    ? 'text-brand-black hover:text-brand-red'
    : 'text-white hover:text-brand-red'

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <Image
              src="/logo.png"
              alt="American Paving Logo"
              width={140}
              height={44}
              priority
              className="h-12 w-auto"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className={`font-medium transition-colors ${linkClass}`}>
                {link.label}
              </Link>
            ))}

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button className={`flex items-center gap-1 font-medium transition-colors ${linkClass}`}>
                Our Services{' '}
                <FaChevronDown
                  className={`text-xs transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {servicesOpen && (
                <div className="absolute top-full left-0 w-64 bg-white shadow-xl rounded-xl py-2 mt-2">
                  {services.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/our-services/${service.slug}`}
                      className="block px-4 py-2 text-brand-gray hover:text-brand-red hover:bg-brand-lightgray transition-colors text-sm"
                    >
                      {service.name}
                    </Link>
                  ))}
                  <div className="border-t border-gray-100 mt-2 pt-2">
                    <Link
                      href="/our-services"
                      className="block px-4 py-2 text-brand-red font-semibold text-sm hover:bg-brand-lightgray"
                    >
                      View All Services
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              href="tel:+17047715109"
              className={`flex items-center gap-2 font-semibold transition-colors ${linkClass}`}
            >
              <FaPhone className="text-brand-red" />
              (704) 771-5109
            </Link>
            <Link
              href="/get-a-free-estimate"
              className="bg-brand-red text-white px-6 py-3 rounded-full font-semibold hover:bg-brand-darkred transition-colors"
            >
              Free Estimate
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            className={`lg:hidden ${scrolled ? 'text-brand-black' : 'text-white'}`}
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <HiMenu className="w-7 h-7" />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <Dialog open={mobileOpen} onClose={setMobileOpen} className="lg:hidden">
        <div className="fixed inset-0 bg-black/50 z-40" aria-hidden="true" />
        <DialogPanel className="fixed inset-y-0 right-0 w-80 bg-white z-50 shadow-xl flex flex-col">
          <div className="flex items-center justify-between p-4 border-b">
            <Image src="/logo.png" alt="American Paving" width={120} height={38} className="h-10 w-auto" />
            <button onClick={() => setMobileOpen(false)} aria-label="Close menu">
              <HiX className="w-6 h-6 text-brand-black" />
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto p-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block py-3 px-4 text-brand-black hover:text-brand-red hover:bg-brand-lightgray rounded-lg font-medium"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2">
              <p className="px-4 text-xs font-semibold text-brand-gray uppercase tracking-widest mb-2">
                Our Services
              </p>
              {services.map((service) => (
                <Link
                  key={service.slug}
                  href={`/our-services/${service.slug}`}
                  className="block py-2 px-4 text-brand-gray hover:text-brand-red text-sm"
                  onClick={() => setMobileOpen(false)}
                >
                  {service.name}
                </Link>
              ))}
            </div>
          </nav>
          <div className="p-4 border-t space-y-3">
            <a
              href="tel:+17047715109"
              className="flex items-center justify-center gap-2 py-3 rounded-full border-2 border-brand-black font-semibold text-brand-black"
            >
              <FaPhone className="text-brand-red" />
              (704) 771-5109
            </a>
            <Link
              href="/get-a-free-estimate"
              className="flex items-center justify-center py-3 rounded-full bg-brand-red text-white font-semibold"
              onClick={() => setMobileOpen(false)}
            >
              Get A Free Estimate
            </Link>
          </div>
        </DialogPanel>
      </Dialog>
    </header>
  )
}
