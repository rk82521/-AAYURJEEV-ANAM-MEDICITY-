import services from '../../../data/services.json';
import Image from 'next/image';
import { notFound } from 'next/navigation';

function slugify(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function generateStaticParams() {
  return services.map((s) => ({ slug: slugify(s.title) }));
}

export default function ServiceDetail({ params }: { params: { slug: string } }) {
  const item = services.find((s) => slugify(s.title) === params.slug);
  if (!item) return notFound();

  return (
    <div className="container py-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <h1 className="text-4xl font-bold mb-4">{item.title}</h1>
          <p className="text-lg text-gray-700 mb-6">{item.description}</p>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-3">Overview</h2>
            <p className="text-gray-600">
              We deliver tailored solutions for {item.title.toLowerCase()} to help your organisation
              achieve measurable results. Our team combines industry best-practices with customised
              strategies built around your objectives, audience, and budget.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-3">Key Features</h2>
            <ul className="list-disc ml-6 text-gray-600 space-y-2">
              <li>Strategic planning and goal-setting aligned to KPIs</li>
              <li>Data-driven campaign design and audience segmentation</li>
              <li>Integrated multi-channel execution (digital, social, search)</li>
              <li>Regular performance reporting and optimisation</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-3">Our Process</h2>
            <ol className="list-decimal ml-6 text-gray-600 space-y-3">
              <li>
                <strong>Discovery:</strong> Stakeholder interviews, current state audit, and goal
                alignment.
              </li>
              <li>
                <strong>Strategy:</strong> Roadmap, channel selection, and campaign planning.
              </li>
              <li>
                <strong>Execution:</strong> Creative, deployment, and campaign management.
              </li>
              <li>
                <strong>Measure & Optimise:</strong> Reporting, A/B testing and continuous
                improvement.
              </li>
            </ol>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-3">Deliverables</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-600">
              <div>
                <h3 className="font-semibold">Included</h3>
                <ul className="list-disc ml-6 mt-2">
                  <li>Campaign brief and channel plan</li>
                  <li>Ad creatives and copy</li>
                  <li>Analytics dashboard and monthly reports</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold">Optional Add-ons</h3>
                <ul className="list-disc ml-6 mt-2">
                  <li>Market research deep-dive</li>
                  <li>Advanced analytics & attribution modeling</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-3">Case Study (Example)</h2>
            <p className="text-gray-600">
              A mid-size B2B client saw a 37% increase in lead volume and a 22% reduction in
              cost-per-lead after a three-month integrated campaign combining paid search, LinkedIn
              outreach and content optimisation. We provided weekly optimisation and a monthly
              strategic review.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-3">Frequently Asked Questions</h2>
            <div className="space-y-4 text-gray-600">
              <div>
                <strong>How long does a typical engagement last?</strong>
                <div>
                  Initial engagements are commonly 3–6 months to allow time for testing and
                  optimisation.
                </div>
              </div>
              <div>
                <strong>Do you work with in-house teams?</strong>
                <div>
                  Yes — we collaborate with internal teams and provide clear handovers and
                  documentation.
                </div>
              </div>
            </div>
          </section>

          <div className="mt-6">
            <a
              href="/contact"
              className="inline-block px-5 py-3 bg-brandBlue text-white rounded shadow"
            >
              Get a Proposal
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
