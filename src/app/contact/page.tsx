import type { Metadata } from 'next'
import ContactForm from '@/components/ContactForm'

export const metadata: Metadata = {
  title: 'Contact Us - Caller UI',
  description: 'Get in touch with us',
}

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-12">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 text-center">
            <h1 className="mb-4 text-4xl font-bold text-gray-900">
              Get In Touch
            </h1>
            <p className="text-lg text-gray-600">
              Have a question or want to work together? We&apos;d love to hear
              from you.
            </p>
          </div>
          <ContactForm />
        </div>
      </div>
    </div>
  )
}
