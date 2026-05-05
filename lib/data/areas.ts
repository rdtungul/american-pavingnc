export interface Area {
  slug: string
  city: string
  state: string
  description: string
  metaTitle: string
  metaDescription: string
}

export const areas: Area[] = [
  {
    slug: 'charlotte',
    city: 'Charlotte',
    state: 'NC',
    description:
      "American Paving is Charlotte's trusted paving contractor with over 60 years of experience serving homeowners and businesses throughout the Charlotte metro area.",
    metaTitle: 'Paving Contractor Charlotte NC | American Paving',
    metaDescription:
      'Top-rated paving contractor in Charlotte NC. Driveways, parking lots, sealcoating, and more. Free estimates. Call (704) 771-5109.',
  },
  {
    slug: 'concord',
    city: 'Concord',
    state: 'NC',
    description:
      'Serving Concord, NC with professional asphalt paving, sealcoating, and repair services.',
    metaTitle: 'Paving Contractor Concord NC | American Paving',
    metaDescription:
      'Professional paving services in Concord NC. Free estimates. Call (704) 771-5109.',
  },
  {
    slug: 'gastonia',
    city: 'Gastonia',
    state: 'NC',
    description:
      'American Paving provides quality paving services to the Gastonia area including driveways, parking lots, and more.',
    metaTitle: 'Paving Contractor Gastonia NC | American Paving',
    metaDescription:
      'Expert paving services in Gastonia NC. Free estimates. Call (704) 771-5109.',
  },
  {
    slug: 'kannapolis',
    city: 'Kannapolis',
    state: 'NC',
    description:
      'Serving Kannapolis and surrounding communities with professional asphalt and concrete services.',
    metaTitle: 'Paving Contractor Kannapolis NC | American Paving',
    metaDescription:
      'Professional paving services in Kannapolis NC. Free estimates. Call (704) 771-5109.',
  },
  {
    slug: 'mooresville',
    city: 'Mooresville',
    state: 'NC',
    description: 'Quality paving solutions for Mooresville, NC residents and businesses.',
    metaTitle: 'Paving Contractor Mooresville NC | American Paving',
    metaDescription:
      'Expert paving services in Mooresville NC. Free estimates. Call (704) 771-5109.',
  },
  {
    slug: 'matthews',
    city: 'Matthews',
    state: 'NC',
    description:
      'American Paving serves the Matthews, NC area with top-quality asphalt paving and maintenance services.',
    metaTitle: 'Paving Contractor Matthews NC | American Paving',
    metaDescription:
      'Professional paving services in Matthews NC. Free estimates. Call (704) 771-5109.',
  },
  {
    slug: 'huntersville',
    city: 'Huntersville',
    state: 'NC',
    description:
      'Trusted paving contractor serving the Huntersville community with quality asphalt services.',
    metaTitle: 'Paving Contractor Huntersville NC | American Paving',
    metaDescription:
      'Expert paving services in Huntersville NC. Free estimates. Call (704) 771-5109.',
  },
  {
    slug: 'mint-hill',
    city: 'Mint Hill',
    state: 'NC',
    description:
      'Serving Mint Hill, NC with professional paving solutions for driveways and commercial properties.',
    metaTitle: 'Paving Contractor Mint Hill NC | American Paving',
    metaDescription:
      'Professional paving services in Mint Hill NC. Free estimates. Call (704) 771-5109.',
  },
  {
    slug: 'indian-trail',
    city: 'Indian Trail',
    state: 'NC',
    description:
      'Quality asphalt paving services for Indian Trail, NC and the surrounding Union County area.',
    metaTitle: 'Paving Contractor Indian Trail NC | American Paving',
    metaDescription:
      'Expert paving services in Indian Trail NC. Free estimates. Call (704) 771-5109.',
  },
  {
    slug: 'rock-hill',
    city: 'Rock Hill',
    state: 'SC',
    description:
      'American Paving also serves Rock Hill, SC with the same quality paving services Charlotte residents trust.',
    metaTitle: 'Paving Contractor Rock Hill SC | American Paving',
    metaDescription:
      'Professional paving services in Rock Hill SC. Free estimates. Call (704) 771-5109.',
  },
]

export function getAreaBySlug(slug: string): Area | undefined {
  return areas.find((a) => a.slug === slug)
}
