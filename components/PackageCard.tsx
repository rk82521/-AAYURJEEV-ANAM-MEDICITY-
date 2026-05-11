import Image from 'next/image';
import Link from 'next/link';

interface PackageItem {
  title: string;
  price: string;
  description: string;
  image: string;
}

function slugify(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export default function PackageCard({ item }: { item: PackageItem }) {
  const slug = slugify(item.title);
  return (
    <Link href={`/packages/${slug}`} className="block">
      <div className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-lg transition-shadow flex flex-col h-full">
        <div className="w-full h-48 relative">
          <Image src={item.image} alt={item.title} fill className="object-cover" unoptimized />
        </div>
        <div className="p-4 flex-1 flex flex-col">
          <h3 className="font-semibold text-lg text-gray-800">{item.title}</h3>
          <div className="text-brandBlue font-semibold mt-2">₹{item.price}</div>
          <p className="text-sm text-gray-600 mt-3 flex-1">{item.description}</p>
          <div className="mt-4">
            <button className="w-full py-2 bg-brandBlue text-white rounded hover:opacity-95 transition">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
