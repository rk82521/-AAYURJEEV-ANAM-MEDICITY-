import highlights from '../../../data/highlights.json';
import Image from 'next/image';
import { notFound } from 'next/navigation';

function slugify(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function generateStaticParams() {
  return highlights.map((h) => ({ slug: slugify(h.title) }));
}

export default function HighlightDetail({ params }: { params: { slug: string } }) {
  const item = highlights.find((h) => slugify(h.title) === params.slug);
  if (!item) return notFound();

  return (
    <div className="container py-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <h1 className="text-4xl font-bold mb-4">{item.title}</h1>
          <p className="text-lg text-gray-700 mb-6">{item.description}</p>
          <section className="text-gray-600">
            <p>
              Learn more about how our {item.title.toLowerCase()} approach helps clients achieve
              measurable outcomes. We combine expertise, process and tools tailored to each
              engagement.
            </p>
            <ul className="list-disc ml-6 mt-4">
              <li>Dedicated specialists</li>
              <li>Proven frameworks and playbooks</li>
              <li>Transparent reporting and collaboration</li>
            </ul>
          </section>
          <div className="mt-6">
            <a href="/contact" className="inline-block px-5 py-3 bg-brandBlue text-white rounded">
              Talk to an Expert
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
