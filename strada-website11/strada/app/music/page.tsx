import type { Metadata } from 'next'
import Link from 'next/link'
import ScrollReveal from '@/components/ScrollReveal'

export const metadata: Metadata = {
  title: 'Music Studio',
  description: 'STRADA Music Studio in New Cairo — professional recording, mixing, sound design, and DJ production. Book your session today.',
}

const services = [
  {
    icon: '♪',
    title: 'Artist Recording',
    description: 'Vocal tracking, instrument recording, and full band sessions in an acoustically treated, professional environment.',
  },
  {
    icon: '◈',
    title: 'Mixing & Mastering',
    description: 'Your tracks, refined. Our engineers bring clarity, depth, and presence to every mix.',
  },
  {
    icon: '⊙',
    title: 'Sound Design',
    description: 'Original compositions, sonic identities for brands, and custom audio production for film and content.',
  },
  {
    icon: '▷',
    title: 'DJ Room',
    description: 'A dedicated DJ production space with professional decks and monitoring. Powered by Atwa.',
  },
  {
    icon: '◻',
    title: 'Beat Production',
    description: 'Original beats and instrumentals across genres. Available for exclusive or non-exclusive licensing.',
  },
  {
    icon: '⊗',
    title: 'Podcast Audio',
    description: 'Studio-grade audio recording and post-production for podcasts and spoken word content.',
  },
]

export default function MusicPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[70vh] flex items-end overflow-hidden border-b border-[#1A1A1A]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(ellipse at 30% 60%, rgba(218,6,0,0.06) 0%, transparent 60%)',
          }}
        />
        <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-[#DA0600] to-transparent opacity-60" />

        {/* Waveform decoration */}
        <div className="absolute right-12 top-1/2 -translate-y-1/2 flex items-center gap-[3px] opacity-10">
          {[40, 70, 30, 90, 50, 80, 35, 60, 75, 45, 85, 55, 40, 70, 30].map((h, i) => (
            <div key={i} className="w-[3px] bg-[#DA0600]" style={{ height: `${h}px` }} />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 pb-20 pt-40 w-full">
          <div
            className="opacity-0"
            style={{ animation: 'fadeUp 0.8s ease 0.2s forwards' }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="section-label">02 — Music</span>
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
              Music
              <br />
              <em style={{ color: '#DA0600' }}>Studio.</em>
            </h1>
            <p className="mt-8 text-[#C8C8C8] max-w-xl leading-relaxed text-sm">
              Engineered for sonic perfection. Whether you&apos;re recording your debut album, 
              designing a brand&apos;s audio identity, or crafting a set — STRADA Music is your space.
            </p>
          </div>
        </div>
      </section>

      {/* ANIMATED WAVEFORM */}
      <section className="py-12 border-b border-[#1A1A1A] overflow-hidden">
        <div className="flex items-center justify-center gap-[4px] h-16">
          {Array.from({ length: 60 }).map((_, i) => (
            <div
              key={i}
              className="w-[3px] bg-[#DA0600] opacity-40"
              style={{
                height: `${20 + Math.sin(i * 0.4) * 18 + Math.random() * 10}px`,
                animation: `pulse ${1 + Math.random()}s ease-in-out infinite alternate`,
                animationDelay: `${i * 0.05}s`,
              }}
            />
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <ScrollReveal>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-8 h-px bg-[#DA0600]" />
              <span className="section-label">Studio Services</span>
            </div>
            <h2
              className="mb-16"
              style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontWeight: 300,
                fontSize: 'clamp(2rem, 4vw, 3rem)',
              }}
            >
              Sound is everything.
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#1A1A1A]">
            {services.map((s, i) => (
              <ScrollReveal key={s.title} delay={i * 80}>
                <div className="service-card bg-[#0A0A0A] h-full">
                  <div
                    className="text-[#DA0600] mb-6 text-2xl"
                    style={{ fontFamily: 'Cormorant Garamond, serif' }}
                  >
                    {s.icon}
                  </div>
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

      {/* TEAM — Loai + Atwa */}
      <section className="py-24 border-t border-[#1A1A1A] bg-[#111111]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <ScrollReveal>
            <span className="section-label block mb-10">The Sound Team</span>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#1A1A1A]">
            {[
              {
                name: 'Loai',
                role: 'Music Director',
                bio: 'Oversees all music production, artist sessions, and sonic direction at STRADA. Loai brings a deep understanding of sound across genres.',
              },
              {
                name: 'Atwa',
                role: 'DJ Room & Production',
                bio: 'Running the DJ room with precision and craft. Atwa handles DJ sessions, live mixing setups, and electronic production.',
              },
            ].map((member, i) => (
              <ScrollReveal key={member.name} delay={i * 100}>
                <div className="bg-[#0A0A0A] p-10">
                  <div className="w-12 h-12 border border-[#DA0600] flex items-center justify-center mb-6">
                    <span className="text-[#DA0600] text-xs tracking-[0.2em] uppercase" style={{ fontFamily: 'Barlow Condensed, sans-serif' }}>
                      {member.name[0]}
                    </span>
                  </div>
                  <h3
                    className="mb-1"
                    style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400, fontSize: '1.5rem' }}
                  >
                    {member.name}
                  </h3>
                  <p className="section-label mb-4">{member.role}</p>
                  <p className="text-[#3A3A3A] text-sm leading-relaxed">{member.bio}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 border-t border-[#1A1A1A]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <ScrollReveal>
            <span className="section-label block mb-6">Book a Session</span>
            <h2
              className="mb-6"
              style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontWeight: 300,
                fontSize: 'clamp(1.8rem, 4vw, 3rem)',
              }}
            >
              Let&apos;s make <em style={{ color: '#DA0600' }}>something worth hearing</em>.
            </h2>
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <Link href="/contact" className="btn-primary">Book the Music Studio</Link>
              <a
                href="https://wa.me/201000000000?text=Hi%20STRADA%2C%20I%27d%20like%20to%20book%20the%20music%20studio."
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
