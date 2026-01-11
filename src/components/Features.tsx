import {
  Lightbulb,
  Rocket,
  Users,
  Shield,
} from '@phosphor-icons/react/dist/ssr'

const features = [
  {
    icon: Lightbulb,
    title: 'Innovative Solutions',
    description:
      'Cutting-edge technology and creative approaches to solve your challenges.',
  },
  {
    icon: Rocket,
    title: 'Fast Performance',
    description:
      'Lightning-fast load times and optimized performance for the best user experience.',
  },
  {
    icon: Users,
    title: 'User Focused',
    description:
      'Designed with your users in mind, ensuring intuitive and accessible interfaces.',
  },
  {
    icon: Shield,
    title: 'Secure & Reliable',
    description:
      'Built with security best practices and reliable infrastructure you can trust.',
  },
]

export default function Features() {
  return (
    <section id="features" className="bg-white py-20">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-gray-900">
            Why Choose Us
          </h2>
          <p className="text-xl text-gray-600">
            We deliver excellence in everything we do
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-xl border border-gray-200 bg-white p-8 shadow-sm transition hover:shadow-lg"
            >
              <div className="mb-4 inline-flex rounded-lg bg-primary-100 p-3 text-primary-600">
                <feature.icon size={32} weight="duotone" />
              </div>
              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
