import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="mt-16 bg-gray-50 border-t">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Company Info with Logo */}
          <div>
            <img
              src="/logo.png"
              alt="AAYURJEEV ANAM MEDICITY logo"
              className="h-12 w-auto object-contain mb-4"
            />
            <div className="font-semibold text-gray-800 mb-1">
              AAYURJEEV ANAM MEDICITY PRIVATE LIMITED
            </div>
            <div className="text-sm text-gray-600">
              Empowering Business Growth & Strategic Excellence
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/services" className="text-gray-600 hover:text-brandBlue">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/packages" className="text-gray-600 hover:text-brandBlue">
                  Packages
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-600 hover:text-brandBlue">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-600 hover:text-brandBlue">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Policy Links */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-4">Policies</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/terms" className="text-gray-600 hover:text-brandBlue">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-gray-600 hover:text-brandBlue">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/refund" className="text-gray-600 hover:text-brandBlue">
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="text-gray-600 hover:text-brandBlue">
                  Shipping & Delivery
                </Link>
              </li>
              <li>
                <Link href="/cancellation" className="text-gray-600 hover:text-brandBlue">
                  Cancellation Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-gray-200 text-center text-sm text-gray-600">
          © {new Date().getFullYear()} AAYURJEEV ANAM MEDICITY. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
