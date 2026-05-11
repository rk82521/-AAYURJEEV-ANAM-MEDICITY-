import services from '../data/services.json';
import ServiceCard from '../components/ServiceCard';
import Image from 'next/image';
import Link from 'next/link';
import highlights from '../data/highlights.json';

export default function Home() {
  return (
    <div>
      <section className="relative h-[60vh] md:h-[72vh] bg-gray-100">
        <Image
          src="https://images.unsplash.com/photo-1529400971008-f566de0e6dfc?q=80&w=1600&auto=format&fit=crop"
          alt="Corporate background"
          fill
          className="object-cover"
          unoptimized
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="container relative z-10 h-full flex flex-col justify-center text-white">
          <h1 className="text-3xl md:text-5xl font-bold">
            Empowering Business Growth & Strategic Excellence
          </h1>
          <p className="mt-4 max-w-2xl text-sm opacity-90">
            AAYURJEEV ANAM MEDICITY PRIVATE LIMITED provides advertising, marketing and business
            support services to help companies grow with confidence.
          </p>
          <div className="mt-6 flex gap-3">
            <a href="/contact" className="px-4 py-2 bg-brandBlue rounded text-white">
              Contact
            </a>
            <a href="/services" className="px-4 py-2 bg-white/90 text-gray-800 rounded">
              Get Started
            </a>
          </div>
        </div>
      </section>

      <section className="container py-12">
        <h2 className="text-2xl font-semibold mb-4">Featured Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.slice(0, 6).map((s, idx) => (
            <ServiceCard key={idx} service={s} />
          ))}
        </div>
      </section>

      <section className="bg-white py-12 border-t">
        <div className="container">
          <h2 className="text-2xl font-semibold mb-4">Why Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {highlights.map((h, i) => (
              <Link
                key={i}
                href={`/highlights/${h.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                className="block"
              >
                <div className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition">
                  <div className="w-full h-36 relative">
                    <Image src={h.image} alt={h.title} fill className="object-cover" unoptimized />
                  </div>
                  <div className="p-6 bg-gray-50">
                    <h3 className="font-semibold">{h.title}</h3>
                    <p className="text-sm text-gray-600 mt-2">{h.description}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
