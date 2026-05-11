import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur z-40 shadow-sm">
      <div className="container flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-3">
          <img
            src="/logo.png"
            alt="AAYURJEEV ANAM MEDICITY logo"
            className="h-12 w-auto object-contain"
          />
          <span className="sr-only">AAYURJEEV ANAM MEDICITY</span>
        </Link>
        <nav className="space-x-4 hidden md:flex">
          <Link href="/services" className="text-gray-700 hover:text-brandBlue">
            Services
          </Link>
          <Link href="/packages" className="text-gray-700 hover:text-brandBlue">
            Packages
          </Link>
          <Link href="/about" className="text-gray-700 hover:text-brandBlue">
            About
          </Link>
          <Link href="/contact" className="text-gray-700 hover:text-brandBlue">
            Contact
          </Link>
        </nav>
        <div className="md:hidden">
          <Link href="/contact" className="px-3 py-1 bg-brandBlue text-white rounded">
            Contact
          </Link>
        </div>
      </div>
    </header>
  );
}
