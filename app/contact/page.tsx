export default function ContactPage() {
  return (
    <div className="container py-12">
      <h1 className="text-3xl font-semibold mb-4">Contact Us</h1>
      <p className="text-gray-600 mb-6">
        Send us a message or reach out via email or phone. We'll get back to you within 1-2 business
        days.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 bg-white rounded shadow-sm">
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Name</label>
              <input
                className="mt-1 block w-full border rounded px-3 py-2"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input
                className="mt-1 block w-full border rounded px-3 py-2"
                placeholder="you@company.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Message</label>
              <textarea
                className="mt-1 block w-full border rounded px-3 py-2 h-28"
                placeholder="Tell us about your needs"
              />
            </div>
            <div>
              <button type="button" className="px-4 py-2 bg-brandBlue text-white rounded">
                Send Message
              </button>
            </div>
          </form>

          <div className="mt-6 text-sm text-gray-600">
            <div>
              <strong>Email:</strong> info@aayurjeev-anam.com
            </div>
            <div className="mt-1">
              <strong>Phone:</strong> +91 98765 43210
            </div>

            <div className="mt-4">
              <h4 className="font-semibold">Office Addresses</h4>
              <div className="mt-2">
                <strong>Head Office (India):</strong>
                <div className="text-sm text-gray-600">
                  123 Business Ave, Industrial Area, Mumbai, Maharashtra
                </div>
              </div>
              <div className="mt-2">
                <strong>APAC Office:</strong>
                <div className="text-sm text-gray-600">
                  Suite 45, Corporate Tower, Melbourne VIC, Australia
                </div>
              </div>
            </div>

            <div className="mt-4">
              <h4 className="font-semibold">Working Hours</h4>
              <div className="text-sm text-gray-600">Mon — Fri: 09:30 — 18:00 IST</div>
            </div>

            <div className="mt-4">
              <h4 className="font-semibold">Follow Us</h4>
              <div className="flex items-center gap-3 mt-2">
                <a href="#" className="text-brandBlue">
                  LinkedIn
                </a>
                <a href="#" className="text-brandBlue">
                  Twitter
                </a>
                <a href="#" className="text-brandBlue">
                  Instagram
                </a>
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="w-full h-96 rounded overflow-hidden">
            <iframe
              className="w-full h-full"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.019096309708!2d144.95373631531718!3d-37.81627997975168!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad65d43d1f1e8c9%3A0x5045675218ce6e0!2sMelbourne%20VIC%2C%20Australia!5e0!3m2!1sen!2sin!4v1600000000000"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="mt-4 text-sm text-gray-600">
            <h4 className="font-semibold">Need faster support?</h4>
            <p>
              Call our support line for urgent enquiries: <strong>+91 98765 43210</strong>
            </p>
          </div>
        </div>
      </div>

      <section className="mt-12 bg-gray-50 p-6 rounded">
        <h2 className="text-2xl font-semibold mb-3">Contact FAQ</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
          <div>
            <strong>How long until you respond?</strong>
            <div className="text-sm">
              Typical response time is 1–2 business days. For urgent matters, call the support
              number above.
            </div>
          </div>
          <div>
            <strong>Do you work internationally?</strong>
            <div className="text-sm">
              Yes — we support clients globally with remote collaboration and APAC coverage.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
