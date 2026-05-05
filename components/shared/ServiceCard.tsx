import Link from 'next/link'
import { IconType } from 'react-icons'

interface ServiceCardProps {
  name: string
  description: string
  href: string
  icon: IconType
}

export default function ServiceCard({ name, description, href, icon: Icon }: ServiceCardProps) {
  return (
    <Link
      href={href}
      className="group bg-white rounded-xl p-8 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300 border-t-4 border-t-transparent hover:border-t-brand-red flex flex-col"
    >
      <div className="w-12 h-12 bg-brand-lightgray rounded-lg flex items-center justify-center mb-4 group-hover:bg-brand-red transition-colors duration-300">
        <Icon className="w-6 h-6 text-brand-red group-hover:text-white transition-colors duration-300" />
      </div>
      <h3 className="text-xl font-bold text-brand-black mb-3 font-heading">{name}</h3>
      <p className="text-brand-gray leading-relaxed flex-1">{description}</p>
      <span className="mt-4 text-brand-red font-semibold text-sm group-hover:underline">
        Learn More &rarr;
      </span>
    </Link>
  )
}
