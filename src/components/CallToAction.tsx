import Link from 'next/link'
import { ArrowRight } from '@phosphor-icons/react/dist/ssr'

export default function CallToAction() {
  return (
    <section className="bg-gradient-to-r from-primary-600 to-primary-700 py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-6 text-4xl font-bold text-white md:text-5xl">
            Ready to Get Started?
          </h2>
          <p className="mb-8 text-xl text-primary-100">
            Join us today and experience the difference. We&apos;re here to help
            you succeed.
          </p>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-lg bg-white px-8 py-4 text-lg font-semibold text-primary-600 shadow-lg transition hover:bg-gray-50"
          >
            Contact Us Now
            <ArrowRight
              size={20}
              className="transition group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  )
}
