import SectionHeader from '@/components/shared/SectionHeader'
import { FaStar, FaQuoteLeft } from 'react-icons/fa'

const testimonials = [
  {
    name: 'John D.',
    location: 'Charlotte, NC',
    rating: 5,
    text: 'American Paving did an excellent job on my driveway. The crew was professional, on time, and cleaned up everything when they were done. Highly recommend!',
  },
  {
    name: 'Sarah M.',
    location: 'Concord, NC',
    rating: 5,
    text: "We had our parking lot repaved and couldn't be happier with the results. Fair pricing, great quality, and the team was very professional throughout the project.",
  },
  {
    name: 'Mike T.',
    location: 'Huntersville, NC',
    rating: 5,
    text: "Got sealcoating done on my driveway and it looks brand new. The team was quick, efficient, and the price was very reasonable. Will definitely use again.",
  },
]

export default function Testimonials() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <SectionHeader
          eyebrow="What Customers Say"
          title="Real Reviews from Real Customers"
          subtitle="Don't just take our word for it. Here's what our Charlotte neighbors have to say."
          centered
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-brand-lightgray rounded-2xl p-8 relative">
              <FaQuoteLeft className="text-brand-red/20 text-5xl absolute top-6 right-6" />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <FaStar key={i} className="text-brand-gold" />
                ))}
              </div>
              <p className="text-brand-gray leading-relaxed mb-6 relative z-10">&ldquo;{t.text}&rdquo;</p>
              <div>
                <p className="font-bold text-brand-black">{t.name}</p>
                <p className="text-sm text-brand-gray">{t.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
