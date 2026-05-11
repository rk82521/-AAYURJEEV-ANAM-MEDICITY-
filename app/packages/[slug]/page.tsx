import packages from '../../../data/packages.json';
import Image from 'next/image';
import { notFound } from 'next/navigation';

function slugify(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function generateStaticParams() {
  return packages.map((p) => ({ slug: slugify(p.title) }));
}

export default function PackageDetail({ params }: { params: { slug: string } }) {
  const item = packages.find((p) => slugify(p.title) === params.slug);
  if (!item) return notFound();

  return (
    <div className="container py-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <h1 className="text-4xl font-bold mb-4">{item.title}</h1>
          <div className="text-brandBlue font-semibold text-xl mb-4">₹{item.price}</div>
          <p className="text-lg text-gray-700 mb-6">{item.description}</p>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-3">What's Included</h2>
            <ul className="list-disc ml-6 text-gray-600 space-y-2">
              <li>Kick-off consultation and needs assessment</li>
              <li>Dedicated project manager and timeline</li>
              <li>Delivery of components listed in the package description</li>
              <li>Monthly performance report and a final handover</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-3">Who Is This For?</h2>
            <p className="text-gray-600">
              This package is suited for small-to-medium businesses seeking a structured, affordable
              way to access professional marketing and operational support without hiring full-time
              staff.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-3">Delivery Timeline</h2>
            <p className="text-gray-600">
              Typical delivery time is 4–8 weeks depending on the scope and approvals. We'll provide
              a detailed timeline during onboarding.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-3">Sample Deliverables</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-600">
              <div>
                <h3 className="font-semibold">Marketing Deliverables</h3>
                <ul className="list-disc ml-6 mt-2">
                  <li>2 campaign creatives</li>
                  <li>Landing page recommendation</li>
                  <li>Monthly analytics report</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold">Operational Deliverables</h3>
                <ul className="list-disc ml-6 mt-2">
                  <li>Process checklist</li>
                  <li>Task assignment and SOP outline</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-3">Next Steps</h2>
            <ol className="list-decimal ml-6 text-gray-600 space-y-2">
              <li>Request a proposal via the contact form.</li>
              <li>Review scope and timeline.</li>
              <li>Approve and schedule the project start date.</li>
            </ol>
          </section>

          <div className="mt-6">
            <a
              href="/contact"
              className="inline-block px-5 py-3 bg-brandBlue text-white rounded shadow"
            >
              Request This Package
            </a>
          </div>
        </div>
        <div className="rounded overflow-hidden shadow-sm h-80 relative">
          <Image src={item.image} alt={item.title} fill className="object-cover" unoptimized />
        </div>
      </div>
    </div>
  );
}
