import { createElement } from 'react'
import { HeartHandshake } from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from '../common/Reveal.jsx'
import BrandLogo from '../ui/BrandLogo.jsx'
import ThemeToggle from '../ui/ThemeToggle.jsx'
import { imageAssets } from '../../data/imageAssets.js'
import { useTheme } from '../../context/ThemeContext.jsx'

const defaultImage = imageAssets.auth

function AuthLayout({
  children,
  imageUrl = defaultImage,
  imageAlt = 'Volunteers taking part in a community support event',
  visualHeading = 'A little support can make a big difference.',
  visualDescription = 'CareBridge brings people together to make everyday life easier and communities stronger.',
  visualIcon: VisualIcon = HeartHandshake,
}) {
  const { theme, onChange } = useTheme()

  return (
    <div className="min-h-screen bg-background text-main-text">
      <div className="mx-auto grid min-h-screen max-w-[1600px] lg:grid-cols-[minmax(0,1.05fr)_minmax(420px,0.95fr)]">
        <div className="flex items-start justify-center px-4 py-6 sm:px-8 sm:py-8 lg:items-center lg:px-12 xl:px-20">
          <div className="w-full max-w-xl">
            <div className="mb-8 flex items-center justify-between gap-3">
              <Link
                aria-label="CareBridge home"
                className="inline-flex items-center gap-2.5 rounded-control"
                to="/"
              >
                <BrandLogo />
                <span className="text-lg font-semibold tracking-tight text-main-text">
                  CareBridge
                </span>
              </Link>
              <ThemeToggle
                onChange={onChange}
                theme={theme}
              />
            </div>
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
              className="community-photo absolute inset-0 h-full w-full object-cover"
              decoding="async"
              height="900"
              loading="lazy"
              src={imageUrl}
              width="1200"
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
