import type { Metadata } from 'next'
import Link from 'next/link'
import ScrollReveal from '@/components/ScrollReveal'

export const metadata: Metadata = {
  title: 'STRADA — Premium Creative House | New Cairo, Egypt',
  description: 'STRADA is a premium creative house in New Cairo, Egypt. Production studio, music studio, content creation, podcasting, and community building.',
}

const pillars = [
  {
    number: '01',
    title: 'Production',
    subtitle: 'Studio & Cyclorama',
    description:
      'A world-class production environment featuring a full cyclorama studio, professional lighting rigs, and everything needed to execute at the highest level.',
    href: '/production',
  },
  {
    number: '02',
    title: 'Music',
    subtitle: 'Recording & Sound Design',
    description:
      'Our music studio is engineered for sonic precision — from artist recording sessions and mixing, to original compositions and DJ production.',
    href: '/music',
  },
  {
    number: '03',
    title: 'Content',
    subtitle: 'Podcast & Video Production',
    description:
      'Full-service content and podcast production. Strategy, filming, editing, and distribution — built for the creators, brands, and voices that matter.',
    href: '/content',
  },
  {
    number: '04',
    title: 'Community',
    subtitle: 'Network & Events',
    description:
      'A curated community of Egypt\'s most ambitious creatives, entrepreneurs, and makers. Events, collaborations, and connections that move culture.',
    href: '/contact',
  },
]

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
        {/* Background grid lines */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(#F5F5F5 1px, transparent 1px), linear-gradient(90deg, #F5F5F5 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />

        {/* Red vertical accent */}
        <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-[#DA0600] to-transparent opacity-60" />

        {/* Large background text */}
        <div
          className="absolute right-0 bottom-0 text-[20vw] leading-none font-bold opacity-[0.02] select-none pointer-events-none"
          style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800, color: '#F5F5F5' }}
        >
          STRADA
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 pt-32 pb-20">
          <div className="max-w-5xl">
            {/* Label */}
            <div className="flex items-center gap-4 mb-10 opacity-0" style={{ animation: 'fadeUp 0.8s ease 0.2s forwards' }}>
              <div className="w-8 h-px bg-[#DA0600]" />
              <span className="section-label">New Cairo, Egypt — Est. 2023</span>
            </div>

            {/* Main headline */}
            <h1
              className="opacity-0"
              style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontWeight: 300,
                fontSize: 'clamp(3.5rem, 10vw, 9rem)',
                lineHeight: 0.95,
                letterSpacing: '-0.02em',
                animation: 'fadeUp 1s ease 0.4s forwards',
              }}
            >
              Where
              <br />
              <em style={{ color: '#DA0600', fontStyle: 'italic' }}>Vision</em>
              <br />
              Becomes
              <br />
              Reality.
            </h1>

            {/* Subheadline */}
            <p
              className="mt-10 text-[#C8C8C8] max-w-lg leading-relaxed opacity-0"
              style={{ fontWeight: 300, fontSize: '1rem', animation: 'fadeUp 0.8s ease 0.7s forwards' }}
            >
              STRADA is a premium creative house offering production, music, content, and community — 
              built for those who refuse to compromise on quality.
            </p>

            {/* CTAs */}
            <div
              className="flex flex-wrap gap-4 mt-12 opacity-0"
              style={{ animation: 'fadeUp 0.8s ease 0.9s forwards' }}
            >
              <Link href="/contact" className="btn-primary">
                Book a Session
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
              <a
                href="https://wa.me/201000000000?text=Hi%20STRADA%2C%20I%27d%20like%20to%20learn%20more."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <div className="w-px h-12 bg-[#F5F5F5] animate-pulse" />
          <span className="section-label text-[0.55rem]">Scroll</span>
        </div>
      </section>

      {/* PILLARS */}
      <section className="py-32 border-t border-[#1A1A1A]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <ScrollReveal>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-8 h-px bg-[#DA0600]" />
              <span className="section-label">What We Do</span>
            </div>
            <h2
              className="mb-16"
              style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontWeight: 300,
                fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                lineHeight: 1.1,
              }}
            >
              Four pillars. <br />
              <em style={{ color: '#DA0600' }}>One house.</em>
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#1A1A1A]">
            {pillars.map((pillar, i) => (
              <ScrollReveal key={pillar.number} delay={i * 100}>
                <Link href={pillar.href} className="service-card block group h-full bg-[#0A0A0A]">
                  <div className="flex justify-between items-start mb-8">
                    <span
                      className="text-[#DA0600] text-xs tracking-[0.3em]"
                      style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 500 }}
                    >
                      {pillar.number}
                    </span>
                    <svg
                      className="text-[#3A3A3A] group-hover:text-[#DA0600] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path d="M7 17L17 7M17 7H7M17 7v10" />
                    </svg>
                  </div>
                  <h3
                    className="mb-1 group-hover:text-[#DA0600] transition-colors duration-300"
                    style={{
                      fontFamily: 'Cormorant Garamond, serif',
                      fontWeight: 400,
                      fontSize: '1.8rem',
                    }}
                  >
                    {pillar.title}
                  </h3>
                  <p className="text-[#DA0600] text-xs tracking-[0.2em] uppercase mb-4" style={{ fontFamily: 'Barlow Condensed, sans-serif' }}>
                    {pillar.subtitle}
                  </p>
                  <p className="text-[#3A3A3A] text-sm leading-relaxed group-hover:text-[#C8C8C8] transition-colors duration-300">
                    {pillar.description}
                  </p>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* MANIFESTO */}
      <section className="py-32 border-t border-[#1A1A1A] relative overflow-hidden">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-px bg-gradient-to-l from-transparent to-[#DA0600] opacity-20" />
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <ScrollReveal>
            <div className="max-w-3xl">
              <span className="section-label block mb-8">Our Philosophy</span>
              <blockquote
                style={{
                  fontFamily: 'Cormorant Garamond, serif',
                  fontWeight: 300,
                  fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
                  lineHeight: 1.4,
                  color: '#C8C8C8',
                }}
              >
                &ldquo;We don&apos;t just provide space — we create the conditions for 
                <em style={{ color: '#DA0600' }}> extraordinary work</em> to happen.&rdquo;
              </blockquote>
              <div className="mt-8 flex items-center gap-4">
                <div className="w-12 h-px bg-[#DA0600]" />
                <span className="text-[#3A3A3A] text-xs tracking-[0.3em] uppercase" style={{ fontFamily: 'Barlow Condensed, sans-serif' }}>
                  STRADA — New Cairo
                </span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* SPONSORS STRIP */}
      <section className="py-16 border-t border-b border-[#1A1A1A]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <span className="section-label whitespace-nowrap">Trusted By</span>
              <div className="flex flex-wrap items-center gap-12 md:gap-16">
                {['Vondera', 'Puvana', 'Beyond The Pitch'].map((brand) => (
                  <span
                    key={brand}
                    className="text-[#3A3A3A] hover:text-[#C8C8C8] transition-colors tracking-[0.2em] uppercase text-sm"
                    style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 500 }}
                  >
                    {brand}
                  </span>
                ))}
                <span
                  className="text-[#DA0600] tracking-[0.2em] uppercase text-xs"
                  style={{ fontFamily: 'Barlow Condensed, sans-serif' }}
                >
                  + More
                </span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <ScrollReveal>
            <span className="section-label block mb-6">Ready to Create?</span>
            <h2
              className="mb-6 mx-auto max-w-2xl"
              style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontWeight: 300,
                fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                lineHeight: 1.1,
              }}
            >
              Your next project starts at <em style={{ color: '#DA0600' }}>STRADA</em>.
            </h2>
            <p className="text-[#3A3A3A] mb-10 max-w-md mx-auto text-sm leading-relaxed">
              Book a tour, reserve a studio, or reach out to discuss your project. We respond fast.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="btn-primary">
                Book Now
              </Link>
              <a
                href="https://instagram.com/stradahouse"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                Follow on Instagram
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
