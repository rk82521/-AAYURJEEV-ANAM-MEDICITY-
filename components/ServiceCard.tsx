import Image from 'next/image';
import Link from 'next/link';

interface Service {
  title: string;
  description: string;
  image: string;
}

function slugify(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export default function ServiceCard({ service }: { service: Service }) {
  const slug = slugify(service.title);
  return (
    <Link href={`/services/${slug}`} className="block">
      <div className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-lg transition-shadow h-full">
        <div className="w-full h-40 relative">
          <Image
            src={service.image}
            alt={service.title}
            fill
            className="object-cover"
            unoptimized
          />
        </div>
        <div className="p-4">
          <h3 className="font-semibold text-lg text-gray-800">{service.title}</h3>
          <p className="text-sm text-gray-600 mt-2">{service.description}</p>
        </div>
      </div>
    </Link>
  );
}
