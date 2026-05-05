import SectionHeader from '@/components/shared/SectionHeader'
import { FaMedal, FaHandshake, FaClock, FaDollarSign } from 'react-icons/fa'

const reasons = [
  {
    icon: FaMedal,
    title: '60+ Years of Excellence',
    description:
      'Decades of experience serving Charlotte, NC means we know paving inside and out. Our reputation is built on quality work and happy customers.',
  },
  {
    icon: FaHandshake,
    title: 'Licensed & Insured',
    description:
      'Full licensing and insurance coverage gives you peace of mind knowing your project is protected from start to finish.',
  },
  {
    icon: FaClock,
    title: 'On-Time, Every Time',
    description:
      'We respect your time and schedule. Projects are completed efficiently without sacrificing the quality you deserve.',
  },
  {
    icon: FaDollarSign,
    title: 'Competitive Pricing',
    description:
      "Top-quality paving doesn't have to break the bank. We offer fair, transparent pricing with no hidden fees.",
  },
]

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-brand-black">
      <div className="container mx-auto px-4">
        <SectionHeader
          eyebrow="Why American Paving"
          title="Why Charlotte Trusts Us"
          subtitle="We've built our reputation one driveway at a time. Here's what makes us different."
          centered
          light
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason) => (
            <div key={reason.title} className="text-center group">
              <div className="w-16 h-16 bg-brand-red rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <reason.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white font-heading mb-3">{reason.title}</h3>
              <p className="text-gray-400 leading-relaxed">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
