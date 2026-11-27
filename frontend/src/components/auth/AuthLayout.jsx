import { createElement } from 'react'
import { HeartHandshake } from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from '../common/Reveal.jsx'

const defaultImage =
  'https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1400&q=85'

function AuthLayout({
  children,
  imageUrl = defaultImage,
  imageAlt = 'Community volunteers working together to support their neighbors',
  visualHeading = 'A little support can make a big difference.',
  visualDescription = 'CareBridge brings people together to make everyday life easier and communities stronger.',
  visualIcon: VisualIcon = HeartHandshake,
}) {
  return (
    <div className="min-h-screen bg-background text-main-text">
      <div className="mx-auto grid min-h-screen max-w-[1600px] lg:grid-cols-[minmax(0,1.05fr)_minmax(420px,0.95fr)]">
        <div className="flex items-start justify-center px-4 py-6 sm:px-8 sm:py-8 lg:items-center lg:px-12 xl:px-20">
          <div className="w-full max-w-xl">
            <Link
              aria-label="CareBridge home"
              className="mb-8 inline-flex items-center gap-2.5 rounded-control"
              to="/"
            >
              <span className="inline-flex size-10 items-center justify-center rounded-control bg-soft-green text-primary">
                <HeartHandshake aria-hidden="true" size={21} />
              </span>
              <span className="text-lg font-semibold tracking-tight text-main-text">
                CareBridge
              </span>
            </Link>
            <Reveal>{children}</Reveal>
            <p className="mt-8 text-center text-xs text-secondary-text">
              Neighbors helping neighbors.
            </p>
          </div>
        </div>

        <aside className="relative hidden min-h-screen overflow-hidden bg-primary-dark lg:block">
          {imageUrl && (
            <img
              alt={imageAlt}
              className="absolute inset-0 h-full w-full object-cover"
              src={imageUrl}
            />
          )}
          {imageUrl && (
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-primary-dark/70"
            />
          )}
          <div className="relative z-10 flex min-h-screen flex-col justify-end p-10 text-white xl:p-14">
            <span className="mb-5 inline-flex size-12 items-center justify-center rounded-control bg-white/15">
              {createElement(VisualIcon, {
                'aria-hidden': true,
                className: 'h-6 w-6',
              })}
            </span>
            <p className="text-sm font-semibold tracking-wider text-white/85">
              CAREBRIDGE COMMUNITY
            </p>
            <h2 className="mt-3 max-w-lg text-3xl font-semibold leading-tight xl:text-4xl">
              {visualHeading}
            </h2>
            <p className="mt-4 max-w-lg text-base leading-7 text-white/85">
              {visualDescription}
            </p>
          </div>
        </aside>
      </div>
    </div>
  )
}

export default AuthLayout
