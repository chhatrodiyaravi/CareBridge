import { motion as Motion, useReducedMotion } from 'framer-motion'
import { Card, SectionHeading } from '../../../../components/ui/index.js'
import Reveal from '../../../../components/common/Reveal.jsx'
import { imageAssets } from '../../../../data/imageAssets.js'

const galleryItems = [
  {
    image: imageAssets.about.gallery.groceries,
    alt: 'Volunteers distributing food boxes to community members',
    title: 'A hand with the essentials',
    description:
      'A grocery pickup can make an everyday task easier to manage.',
  },
  {
    image: imageAssets.about.gallery.volunteers,
    alt: 'A team bringing their hands together in a show of community support',
    title: 'People working together',
    description:
      'Small acts of cooperation help neighbors feel more connected.',
  },
  {
    image: imageAssets.about.gallery.transportation,
    alt: 'An older couple walking together along a garden path',
    title: 'A ride when it matters',
    description:
      'Local volunteers can help with essential trips and appointments.',
  },
]

function CommunityGallerySection() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      aria-labelledby="community-gallery-heading"
      className="bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <Reveal>
          <SectionHeading
            id="community-gallery-heading"
            eyebrow="Community in action"
            title="Support Can Take Many Forms"
            description="From everyday errands to a ride across town, practical help brings people closer."
          />
        </Reveal>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3">
          {galleryItems.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.06}>
              <Card
                as="article"
                padding="none"
                className="h-full overflow-hidden"
              >
                <div className="overflow-hidden">
                  <Motion.img
                    src={item.image}
                    alt={item.alt}
                    width="640"
                    height="480"
                    loading="lazy"
                    decoding="async"
                    data-image-reveal
                    whileHover={
                      shouldReduceMotion ? undefined : { scale: 1.045 }
                    }
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.45,
                      ease: [0.2, 0.75, 0.25, 1],
                    }}
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <div className="p-5 sm:p-6">
                  <h3 className="text-lg font-semibold text-main-text">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-secondary-text">
                    {item.description}
                  </p>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CommunityGallerySection
