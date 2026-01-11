import Link from 'next/link'
import { ArrowRight } from '@phosphor-icons/react/dist/ssr'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-primary-100 py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-6 text-5xl font-bold leading-tight text-gray-900 md:text-6xl lg:text-7xl">
            Welcome to <span className="text-primary-600">CallerUI</span>
          </h1>
          <p className="mb-8 text-xl text-gray-600 md:text-2xl">
            Building amazing experiences with modern web technologies
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="group flex items-center gap-2 rounded-lg bg-primary-600 px-8 py-4 text-lg font-semibold text-white shadow-lg transition hover:bg-primary-700"
            >
              Get Started
              <ArrowRight
                size={20}
                className="transition group-hover:translate-x-1"
              />
            </Link>
            <Link
              href="#features"
              className="rounded-lg border-2 border-primary-600 px-8 py-4 text-lg font-semibold text-primary-600 transition hover:bg-primary-50"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
