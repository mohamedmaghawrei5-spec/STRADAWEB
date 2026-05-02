import type { Metadata } from 'next'
import Link from 'next/link'
import ScrollReveal from '@/components/ScrollReveal'

export const metadata: Metadata = {
  title: 'Content & Podcast Production',
  description: 'Full-service content and podcast production at STRADA, New Cairo. Strategy, filming, editing, and distribution for creators and brands.',
}

const services = [
  {
    title: 'Podcast Production',
    description: 'End-to-end podcast creation — studio recording, branding, episode editing, show notes, and multi-platform distribution.',
  },
  {
    title: 'Video Content',
    description: 'Short-form and long-form video for social, YouTube, and brand campaigns. From concept to final cut.',
  },
  {
    title: 'Content Strategy',
    description: 'We don\'t just film — we plan. Content calendars, platform strategies, and creative direction that builds audiences.',
  },
  {
    title: 'Brand Storytelling',
    description: 'Corporate films, founder stories, and brand documentaries that communicate who you are and why it matters.',
  },
  {
    title: 'Social Media Content',
    description: 'High-volume content days producing Reels, TikToks, and platform-native content for brands with volume needs.',
  },
  {
    title: 'Interview & Talk Shows',
    description: 'Multi-camera interview setups, talk show formats, and panel discussions — the full production stack.',
  },
]

const showFeature = {
  title: 'Beyond The Pitch',
  subtitle: 'STRADA Original',
  description:
    'Our flagship show exploring the intersection of entrepreneurship, creativity, and ambition in Egypt and the Arab world. Sponsors include Vondera and Puvana.',
  tags: ['Entrepreneurship', 'Egypt', 'Series', 'Multi-Camera'],
}

export default function ContentPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[70vh] flex items-end overflow-hidden border-b border-[#1A1A1A]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(ellipse at 80% 40%, rgba(218,6,0,0.05) 0%, transparent 60%)',
          }}
        />
        <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-[#DA0600] to-transparent opacity-60" />

        <div className="max-w-7xl mx-auto px-6 md:px-12 pb-20 pt-40 w-full">
          <div
            className="opacity-0"
            style={{ animation: 'fadeUp 0.8s ease 0.2s forwards' }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="section-label">03 — Content</span>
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
              Content &
              <br />
              <em style={{ color: '#DA0600' }}>Podcast.</em>
            </h1>
            <p className="mt-8 text-[#C8C8C8] max-w-xl leading-relaxed text-sm">
              For brands and creators who understand that consistent, high-quality content 
              is the most powerful asset in their toolkit. We build it with you.
            </p>
          </div>
        </div>
      </section>

      {/* FEATURED SHOW */}
      <section className="py-24 border-b border-[#1A1A1A]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <ScrollReveal>
            <span className="section-label block mb-10">Featured Production</span>
            <div className="border border-[#DA0600]/20 p-px">
              <div className="bg-[#111111] p-10 md:p-16">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                  <div>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-2 h-2 bg-[#DA0600] rounded-full animate-pulse" />
                      <span className="section-label">{showFeature.subtitle}</span>
                    </div>
                    <h2
                      className="mb-4"
                      style={{
                        fontFamily: 'Cormorant Garamond, serif',
                        fontWeight: 400,
                        fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                        lineHeight: 1.1,
                      }}
                    >
                      {showFeature.title}
                    </h2>
                    <p className="text-[#C8C8C8] text-sm leading-relaxed mb-8">
                      {showFeature.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-8">
                      {showFeature.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-[#3A3A3A] px-3 py-1 text-[#3A3A3A] text-xs tracking-[0.2em] uppercase"
                          style={{ fontFamily: 'Barlow Condensed, sans-serif' }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-3 flex-wrap">
                      <span className="section-label">Sponsors:</span>
                      <span className="text-[#C8C8C8] text-xs tracking-[0.15em] uppercase" style={{ fontFamily: 'Barlow Condensed, sans-serif' }}>
                        Vondera · Puvana
                      </span>
                    </div>
                  </div>
                  <div className="border border-[#1A1A1A] aspect-video flex items-center justify-center bg-[#0A0A0A]">
                    <div className="text-center">
                      <div className="w-16 h-16 border border-[#DA0600] rounded-full flex items-center justify-center mx-auto mb-4 group cursor-pointer hover:bg-[#DA0600] transition-colors">
                        <svg className="ml-1" width="18" height="18" viewBox="0 0 24 24" fill="#DA0600">
                          <polygon points="5 3 19 12 5 21 5 3" className="group-hover:fill-white" />
                        </svg>
                      </div>
                      <p className="text-[#3A3A3A] text-xs tracking-[0.2em] uppercase" style={{ fontFamily: 'Barlow Condensed, sans-serif' }}>
                        Trailer Coming Soon
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <ScrollReveal>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-8 h-px bg-[#DA0600]" />
              <span className="section-label">What We Produce</span>
            </div>
            <h2
              className="mb-16"
              style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontWeight: 300,
                fontSize: 'clamp(2rem, 4vw, 3rem)',
              }}
            >
              Content that <em style={{ color: '#DA0600' }}>moves</em>.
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

      {/* PROCESS */}
      <section className="py-24 border-t border-[#1A1A1A] bg-[#111111]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <ScrollReveal>
            <span className="section-label block mb-10">Our Process</span>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-px bg-[#1A1A1A]">
            {[
              { step: '01', title: 'Strategy', desc: 'Goals, audience, format, and platform planning.' },
              { step: '02', title: 'Production', desc: 'Filming, recording, and capturing in-studio.' },
              { step: '03', title: 'Post', desc: 'Editing, sound design, color, and graphics.' },
              { step: '04', title: 'Distribute', desc: 'Publishing, scheduling, and performance tracking.' },
            ].map((p, i) => (
              <ScrollReveal key={p.step} delay={i * 100}>
                <div className="bg-[#0A0A0A] p-8">
                  <span className="text-[#DA0600] text-xs tracking-[0.3em] block mb-4" style={{ fontFamily: 'Barlow Condensed, sans-serif' }}>
                    {p.step}
                  </span>
                  <h3
                    className="mb-3"
                    style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400, fontSize: '1.3rem' }}
                  >
                    {p.title}
                  </h3>
                  <p className="text-[#3A3A3A] text-sm leading-relaxed">{p.desc}</p>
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
            <span className="section-label block mb-6">Start Your Show</span>
            <h2
              className="mb-6"
              style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontWeight: 300,
                fontSize: 'clamp(1.8rem, 4vw, 3rem)',
              }}
            >
              Your story deserves to be <em style={{ color: '#DA0600' }}>heard</em>.
            </h2>
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <Link href="/contact" className="btn-primary">Start a Project</Link>
              <a
                href="https://wa.me/201000000000?text=Hi%20STRADA%2C%20I%27d%20like%20to%20discuss%20a%20content%20project."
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
