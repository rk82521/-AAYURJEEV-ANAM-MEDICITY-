import services from '../../data/services.json';
import ServiceCard from '../../components/ServiceCard';

export default function ServicesPage() {
  return (
    <div className="container py-12">
      <h1 className="text-3xl font-semibold mb-6">Our Services</h1>
      <p className="text-gray-600 mb-8">
        We offer a range of advertising, marketing and business support services tailored to your
        needs.
      </p>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Advertising & Marketing</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {services.slice(0, 3).map((s, idx) => (
            <ServiceCard key={idx} service={s} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Business Support</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.slice(3).map((s, idx) => (
            <ServiceCard key={idx} service={s} />
          ))}
        </div>
      </section>
    </div>
  );
}
