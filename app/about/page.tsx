import Image from 'next/image';

export default function AboutPage() {
  return (
    <div className="container py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">About Us</h1>
      
      {/* Company Introduction */}
      <div className="mb-12">
        <p className="text-lg text-gray-700 mb-4">
          AAYURJEEV ANAM MEDICITY PRIVATE LIMITED is a leading professional services firm dedicated to empowering businesses through strategic excellence and innovative solutions. We specialize in advertising, marketing, and comprehensive business support services that drive measurable growth and sustainable success.
        </p>
        <p className="text-gray-600">
          With a commitment to operational excellence and strategic thinking, we partner with organizations across industries to help them navigate complex business challenges, optimize their operations, and achieve their growth objectives. Our team of experienced professionals brings deep expertise in digital marketing, branding, business consulting, and operational support.
        </p>
      </div>

      {/* Mission and Vision with Image */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-3">Our Mission</h2>
            <p className="text-gray-600">
              To empower businesses with measurable marketing strategies and reliable operational support, enabling strategic growth and long-term success. We are committed to delivering exceptional value through innovative solutions, data-driven insights, and unwavering dedication to our clients' success.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-3">Our Vision</h2>
            <p className="text-gray-600">
              To be a trusted partner for enterprises seeking to scale thoughtfully and sustainably. We envision a future where businesses of all sizes have access to world-class strategic guidance and operational support that enables them to thrive in an ever-evolving marketplace.
            </p>
          </div>
        </div>

        <div className="rounded-lg overflow-hidden shadow-lg h-80 relative">
          <Image
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1400&auto=format&fit=crop"
            alt="Professional team collaboration"
            fill
            className="object-cover"
            unoptimized
          />
        </div>
      </div>

      {/* What We Do */}
      <div className="mb-12">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">What We Do</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h3 className="text-xl font-semibold text-brandBlue mb-3">Marketing & Advertising</h3>
            <p className="text-gray-600">
              We create compelling marketing strategies and advertising campaigns that drive brand awareness, customer engagement, and business growth through digital marketing, SEO, SEM, and social media.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h3 className="text-xl font-semibold text-brandBlue mb-3">Business Consulting</h3>
            <p className="text-gray-600">
              Our strategic consulting services help businesses optimize processes, improve efficiency, and scale operations effectively through data-driven insights and proven methodologies.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h3 className="text-xl font-semibold text-brandBlue mb-3">Operational Support</h3>
            <p className="text-gray-600">
              We provide comprehensive operational support including administrative services, market research, analytics, and end-to-end solutions that improve productivity and reduce costs.
            </p>
          </div>
        </div>
      </div>

      {/* Our Values */}
      <div className="mb-12">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Our Core Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-brandBlue rounded-full flex items-center justify-center text-white font-bold text-xl">
                E
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Excellence</h3>
              <p className="text-gray-600">
                We are committed to delivering exceptional quality in everything we do, continuously raising the bar for ourselves and our clients.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-brandBlue rounded-full flex items-center justify-center text-white font-bold text-xl">
                I
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Integrity</h3>
              <p className="text-gray-600">
                We operate with transparency, honesty, and ethical practices in all our business relationships and decisions.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-brandBlue rounded-full flex items-center justify-center text-white font-bold text-xl">
                I
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Innovation</h3>
              <p className="text-gray-600">
                We embrace creativity and forward-thinking approaches to solve complex business challenges and drive meaningful results.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-brandBlue rounded-full flex items-center justify-center text-white font-bold text-xl">
                P
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Partnership</h3>
              <p className="text-gray-600">
                We build long-term relationships with our clients, working collaboratively as trusted partners in their success journey.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="bg-gray-50 rounded-lg p-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Why Choose Us</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">✓ Proven Expertise</h3>
            <p className="text-gray-600">
              Our team brings years of experience across diverse industries, delivering results-driven solutions.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">✓ Customized Solutions</h3>
            <p className="text-gray-600">
              We tailor our services to meet your unique business needs and objectives.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">✓ Data-Driven Approach</h3>
            <p className="text-gray-600">
              We leverage analytics and insights to make informed decisions and optimize performance.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">✓ Dedicated Support</h3>
            <p className="text-gray-600">
              Our team is committed to your success with responsive, reliable, and professional support.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
