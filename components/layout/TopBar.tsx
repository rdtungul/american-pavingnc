import Link from 'next/link'
import { FaPhone, FaClock } from 'react-icons/fa'

export default function TopBar() {
  return (
    <div className="bg-brand-black text-white text-sm py-2 z-50 relative">
      <div className="container mx-auto px-4 flex items-center justify-between">
        <span className="flex items-center gap-2 text-gray-300">
          <FaClock className="text-brand-red" />
          Mon–Sat: 7am–6pm
        </span>
        <Link
          href="tel:+17047715109"
          className="flex items-center gap-2 font-semibold text-white hover:text-brand-red transition-colors"
        >
          <FaPhone className="text-brand-red" />
          (704) 771-5109
        </Link>
      </div>
    </div>
  )
}
