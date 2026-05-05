export interface Service {
  slug: string
  name: string
  shortDescription: string
  description: string
  icon: string
  features: string[]
  metaTitle: string
  metaDescription: string
}

export const services: Service[] = [
  {
    slug: 'asphalt-paving',
    name: 'Asphalt Paving',
    shortDescription: 'Professional asphalt paving for driveways, parking lots, and roads.',
    description:
      'With over 60 years of experience, American Paving delivers superior asphalt paving services throughout Charlotte, NC and surrounding areas. Our skilled team handles projects of all sizes with precision and quality materials.',
    icon: 'FaRoad',
    features: [
      'Commercial and residential projects',
      'High-quality asphalt materials',
      'Expert installation team',
      'Competitive pricing',
      'Free estimates',
    ],
    metaTitle: 'Asphalt Paving Charlotte NC | American Paving',
    metaDescription:
      'Professional asphalt paving in Charlotte NC. Free estimates. 60+ years experience. Call (704) 771-5109.',
  },
  {
    slug: 'sealcoating',
    name: 'Sealcoating',
    shortDescription: 'Protect and extend the life of your asphalt with professional sealcoating.',
    description:
      'Sealcoating is one of the most cost-effective ways to maintain your asphalt. It protects against UV rays, water damage, oil spills, and general wear, extending the life of your pavement significantly.',
    icon: 'FaShieldAlt',
    features: [
      'UV and water protection',
      'Oil and chemical resistance',
      'Enhanced appearance',
      'Extends pavement life',
      'Crack prevention',
    ],
    metaTitle: 'Sealcoating Charlotte NC | American Paving',
    metaDescription:
      'Professional sealcoating services in Charlotte NC. Protect your asphalt. Free estimates. Call (704) 771-5109.',
  },
  {
    slug: 'residential-paving',
    name: 'Residential Paving',
    shortDescription: 'Beautiful, durable paving solutions for your home.',
    description:
      "Transform your home's curb appeal with our residential paving services. From new driveway installations to complete makeovers, we deliver quality results that add value to your property.",
    icon: 'FaHome',
    features: [
      'Custom driveway designs',
      'Curb appeal enhancement',
      'Durable construction',
      'Clean job sites',
      'Respectful of your property',
    ],
    metaTitle: 'Residential Paving Charlotte NC | American Paving',
    metaDescription:
      'Expert residential paving in Charlotte NC. New driveways and renovations. Free estimates. Call (704) 771-5109.',
  },
  {
    slug: 'asphalt-driveway-paving',
    name: 'Asphalt Driveway Paving',
    shortDescription: 'Expert driveway paving that lasts for decades.',
    description:
      'Our asphalt driveway paving service combines quality materials with expert installation to create driveways that are both beautiful and long-lasting. Properly installed asphalt driveways can last 20-30 years with proper maintenance.',
    icon: 'FaCar',
    features: [
      '20-30 year lifespan',
      'Proper base preparation',
      'Quality asphalt mix',
      'Smooth, clean finish',
      'Drainage consideration',
    ],
    metaTitle: 'Asphalt Driveway Paving Charlotte NC | American Paving',
    metaDescription:
      'Professional asphalt driveway installation in Charlotte NC. Long-lasting results. Free estimates. Call (704) 771-5109.',
  },
  {
    slug: 'driveway-repair',
    name: 'Driveway Repair',
    shortDescription: 'Restore your damaged driveway to like-new condition.',
    description:
      "Cracks, potholes, and surface deterioration don't have to mean a full replacement. Our driveway repair specialists can assess the damage and recommend the most cost-effective solution to restore your driveway.",
    icon: 'FaTools',
    features: [
      'Crack filling and sealing',
      'Pothole repair',
      'Surface restoration',
      'Cost-effective solutions',
      'Long-lasting repairs',
    ],
    metaTitle: 'Driveway Repair Charlotte NC | American Paving',
    metaDescription:
      'Expert driveway repair in Charlotte NC. Cracks, potholes, and more. Free estimates. Call (704) 771-5109.',
  },
  {
    slug: 'asphalt-patching',
    name: 'Asphalt Patching',
    shortDescription: 'Fast, reliable patching for potholes and damaged areas.',
    description:
      'Our asphalt patching service quickly addresses damaged sections of your pavement, preventing further deterioration and safety hazards. We use quality materials that bond well with existing asphalt for a lasting repair.',
    icon: 'FaHammer',
    features: [
      'Quick turnaround',
      'Strong bonding materials',
      'Smooth surface finish',
      'Prevents further damage',
      'Commercial and residential',
    ],
    metaTitle: 'Asphalt Patching Charlotte NC | American Paving',
    metaDescription:
      'Fast asphalt patching services in Charlotte NC. Potholes and damaged areas fixed right. Free estimates. Call (704) 771-5109.',
  },
  {
    slug: 'parking-lot-paving',
    name: 'Parking Lot Paving',
    shortDescription: 'Complete parking lot paving and maintenance solutions.',
    description:
      'A well-maintained parking lot makes a great first impression for your business. We handle everything from new parking lot construction to striping, repairs, and ongoing maintenance for commercial properties.',
    icon: 'FaParking',
    features: [
      'New lot construction',
      'Re-paving and resurfacing',
      'Line striping',
      'ADA compliance',
      'Drainage solutions',
    ],
    metaTitle: 'Parking Lot Paving Charlotte NC | American Paving',
    metaDescription:
      'Professional parking lot paving in Charlotte NC. Complete commercial solutions. Free estimates. Call (704) 771-5109.',
  },
  {
    slug: 'concrete-services',
    name: 'Concrete Services',
    shortDescription: 'Quality concrete work for driveways, walkways, and more.',
    description:
      'Beyond asphalt, we offer professional concrete services for curbs, gutters, sidewalks, and specialty applications. Our concrete work is built to last with proper preparation and quality materials.',
    icon: 'FaCube',
    features: [
      'Concrete driveways',
      'Curb and gutter work',
      'Sidewalks and walkways',
      'Decorative concrete',
      'Commercial flatwork',
    ],
    metaTitle: 'Concrete Services Charlotte NC | American Paving',
    metaDescription:
      'Expert concrete services in Charlotte NC. Driveways, curbs, sidewalks, and more. Free estimates. Call (704) 771-5109.',
  },
]

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug)
}
