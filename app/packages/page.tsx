import packages from '../../data/packages.json';
import PackageCard from '../../components/PackageCard';

export default function PackagesPage() {
  return (
    <div className="container py-12">
      <h1 className="text-3xl font-semibold mb-6">Service Packages</h1>
      <p className="text-gray-600 mb-8">
        Choose from pre-built packages designed to deliver quick impact.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {packages.map((p, idx) => (
          <PackageCard key={idx} item={p} />
        ))}
      </div>
    </div>
  );
}
