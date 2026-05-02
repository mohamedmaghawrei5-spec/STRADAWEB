import type { Metadata } from 'next'
import Link from 'next/link'
import ScrollReveal from '@/components/ScrollReveal'

export const metadata: Metadata = {
  title: 'Production Studio & Cyclorama',
  description: 'World-class production studio and cyclorama in New Cairo, Egypt. Professional lighting, cameras, and full production crew available for photo and video shoots.',
}

const specs = [
  { label: 'Cyclorama', value: 'Full White Sweep' },
  { label: 'Space', value: '200+ SQM' },
  { label: 'Lighting', value: 'LED + HMI Rigs' },
  { label: 'Location', value: 'New Cairo, Egypt' },
  { label: 'DoP', value: 'In-house Available' },
  { label: 'Booking', value: 'Half / Full Day' },
]

const services = [
  {
    title: 'Photo Shoots',
    description: 'Fashion, product, editorial, and portrait sessions in a controlled, premium environment with full lighting control.',
  },
  {
    title: 'Video Production',
    description: 'Commercials, brand films, music videos, and narrative content. We handle pre to post.',
  },
  {
    title: 'Content Days',
    description: 'High-volume content creation sessions for brands, influencers, and agencies needing multiple deliverables in one day.',
  },
  {
    title: 'Live Streams',
    description: 'Professional live production setup for product launches, panels, and broadcast-quality streaming.',
  },
  {
    title: 'Cyclorama Rental',
    description: 'Raw studio rental for production teams who bring their own crew — we provide the space, you bring the vision.',
  },
  {
    title: 'Corporate Shoots',
    description: 'Headshots, team photos, and brand identity visuals for companies and organizations.',
  },
]

export default function ProductionPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[70vh] flex items-end overflow-hidden border-b border-[#1A1A1A]">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: 'radial-gradient(circle at 70% 50%, #DA0600 0%, transparent 60%)',
          }}
        />
        <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-[#DA0600] to-transparent opacity-60" />

        <div className="max-w-7xl mx-auto px-6 md:px-12 pb-20 pt-40 w-full">
          <div
            className="opacity-0"
            style={{ animation: 'fadeUp 0.8s ease 0.2s forwards' }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="section-label">01 — Production</span>
            </div>
            <h1
              style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontWeight: 300,
                fontSize: 'clamp(3rem, 8vw, 7rem)',
                lineHeight: 0.95,
                letterSpacing: '-0.02em',
              }}
            >
              Production
              <br />
              <em style={{ color: '#DA0600' }}>Studio.</em>
            </h1>
            <p className="mt-8 text-[#C8C8C8] max-w-xl leading-relaxed text-sm">
              A professional production environment in New Cairo — designed from the ground up 
              for creators, brands, and agencies who demand cinematic quality.
            </p>
          </div>
        </div>
      </section>

      {/* SPECS */}
      <section className="py-20 border-b border-[#1A1A1A]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px bg-[#1A1A1A]">
            {specs.map((spec, i) => (
              <ScrollReveal key={spec.label} delay={i * 60}>
                <div className="bg-[#0A0A0A] p-8 text-center">
                  <p
                    className="text-[#F5F5F5] mb-2"
                    style={{
                      fontFamily: 'Cormorant Garamond, serif',
                      fontWeight: 400,
                      fontSize: '1.1rem',
                    }}
                  >
                    {spec.value}
                  </p>
                  <p className="section-label text-[0.55rem]">{spec.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <ScrollReveal>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-8 h-px bg-[#DA0600]" />
              <span className="section-label">Services</span>
            </div>
            <h2
              className="mb-16"
              style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontWeight: 300,
                fontSize: 'clamp(2rem, 4vw, 3rem)',
              }}
            >
              What we offer
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#1A1A1A]">
            {services.map((s, i) => (
              <ScrollReveal key={s.title} delay={i * 80}>
                <div className="service-card bg-[#0A0A0A] h-full">
                  <h3
                    className="mb-3"
                    style={{
                      fontFamily: 'Cormorant Garamond, serif',
                      fontWeight: 400,
                      fontSize: '1.4rem',
                    }}
                  >
                    {s.title}
                  </h3>
                  <p className="text-[#3A3A3A] text-sm leading-relaxed">{s.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="py-20 border-t border-[#1A1A1A]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
              <div>
                <span className="section-label block mb-6">Our DoP</span>
                <h2
                  className="mb-6"
                  style={{
                    fontFamily: 'Cormorant Garamond, serif',
                    fontWeight: 300,
                    fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
                  }}
                >
                  Yaya — <em style={{ color: '#DA0600' }}>Director of Photography</em>
                </h2>
                <p className="text-[#3A3A3A] leading-relaxed text-sm mb-8">
                  Our in-house DoP brings years of cinematic experience to every shoot. 
                  Available for production bookings, Yaya oversees all visual direction, 
                  lighting design, and camera operation.
                </p>
                <Link href="/contact" className="btn-primary">
                  Book a Production Session
                </Link>
              </div>
              <div className="border border-[#1A1A1A] p-1 aspect-[4/3] flex items-center justify-center bg-[#111111]">
                <div className="text-center">
                  <div className="w-16 h-16 border border-[#DA0600] rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#DA0600" strokeWidth="1.5">
                      <path d="M23 7l-7 5 7 5V7z" />
                      <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
                    </svg>
                  </div>
                  <p className="text-[#3A3A3A] text-xs tracking-[0.2em] uppercase" style={{ fontFamily: 'Barlow Condensed, sans-serif' }}>
                    Studio Visual — Coming Soon
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 border-t border-[#1A1A1A] bg-[#111111]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <ScrollReveal>
            <span className="section-label block mb-6">Reserve Your Date</span>
            <h2
              className="mb-6"
              style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontWeight: 300,
                fontSize: 'clamp(1.8rem, 4vw, 3rem)',
              }}
            >
              The studio is waiting.
            </h2>
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <Link href="/contact" className="btn-primary">Book the Studio</Link>
              <a
                href="https://wa.me/201000000000?text=Hi%20STRADA%2C%20I%27d%20like%20to%20book%20the%20production%20studio."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                WhatsApp Us
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
