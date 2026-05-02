'use client'

import { useState } from 'react'

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.MouseEvent) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.service) return
    setLoading(true)

    // Build WhatsApp message
    const msg = encodeURIComponent(
      `Hi STRADA! My name is ${form.name}.\n\nService: ${form.service}\nEmail: ${form.email}\nPhone: ${form.phone || 'N/A'}\n\nMessage: ${form.message || 'No additional message.'}`
    )

    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
      window.open(`https://wa.me/201000000000?text=${msg}`, '_blank')
    }, 800)
  }

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[50vh] flex items-end overflow-hidden border-b border-[#1A1A1A]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(ellipse at 50% 80%, rgba(218,6,0,0.06) 0%, transparent 60%)',
          }}
        />
        <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-[#DA0600] to-transparent opacity-60" />

        <div className="max-w-7xl mx-auto px-6 md:px-12 pb-20 pt-40 w-full">
          <div
            className="opacity-0"
            style={{ animation: 'fadeUp 0.8s ease 0.2s forwards' }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="section-label">Book Now</span>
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
              Let&apos;s
              <br />
              <em style={{ color: '#DA0600' }}>Create.</em>
            </h1>
          </div>
        </div>
      </section>

      {/* FORM + INFO */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">

            {/* Form */}
            <div className="lg:col-span-3">
              <div
                className="opacity-0"
                style={{ animation: 'fadeUp 0.8s ease 0.4s forwards' }}
              >
                <span className="section-label block mb-8">Booking Request</span>

                {submitted ? (
                  <div className="border border-[#DA0600] p-12 text-center">
                    <div className="w-12 h-12 border border-[#DA0600] rounded-full flex items-center justify-center mx-auto mb-6">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#DA0600" strokeWidth="2">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <h3
                      className="mb-3"
                      style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400, fontSize: '1.8rem' }}
                    >
                      Request Sent
                    </h3>
                    <p className="text-[#3A3A3A] text-sm">
                      WhatsApp opened with your booking details. We&apos;ll confirm within 24 hours.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <label className="form-label">Full Name *</label>
                        <input
                          type="text"
                          name="name"
                          className="form-input"
                          placeholder="Your name"
                          value={form.name}
                          onChange={handleChange}
                        />
                      </div>
                      <div>
                        <label className="form-label">Email *</label>
                        <input
                          type="email"
                          name="email"
                          className="form-input"
                          placeholder="your@email.com"
                          value={form.email}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <label className="form-label">Phone / WhatsApp</label>
                        <input
                          type="tel"
                          name="phone"
                          className="form-input"
                          placeholder="+20 100 000 0000"
                          value={form.phone}
                          onChange={handleChange}
                        />
                      </div>
                      <div>
                        <label className="form-label">Service Interest *</label>
                        <select
                          name="service"
                          className="form-input"
                          value={form.service}
                          onChange={handleChange}
                        >
                          <option value="" disabled>Select a service</option>
                          <optgroup label="Production">
                            <option value="Production Studio — Photo Shoot">Photo Shoot</option>
                            <option value="Production Studio — Video Production">Video Production</option>
                            <option value="Production Studio — Cyclorama Rental">Cyclorama Rental</option>
                            <option value="Production Studio — Content Day">Content Day</option>
                            <option value="Production Studio — Live Stream">Live Stream Setup</option>
                          </optgroup>
                          <optgroup label="Music">
                            <option value="Music Studio — Recording Session">Recording Session</option>
                            <option value="Music Studio — Mixing & Mastering">Mixing & Mastering</option>
                            <option value="Music Studio — DJ Room">DJ Room</option>
                            <option value="Music Studio — Sound Design">Sound Design</option>
                          </optgroup>
                          <optgroup label="Content & Podcast">
                            <option value="Content — Podcast Production">Podcast Production</option>
                            <option value="Content — Video Content">Video Content</option>
                            <option value="Content — Brand Storytelling">Brand Storytelling</option>
                            <option value="Content — Social Media">Social Media Content</option>
                          </optgroup>
                          <optgroup label="Other">
                            <option value="General Enquiry">General Enquiry</option>
                            <option value="Partnership / Sponsorship">Partnership / Sponsorship</option>
                            <option value="Studio Tour">Studio Tour</option>
                          </optgroup>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="form-label">Message</label>
                      <textarea
                        name="message"
                        className="form-input resize-none"
                        rows={4}
                        placeholder="Tell us about your project, dates, budget, or anything else..."
                        value={form.message}
                        onChange={handleChange}
                      />
                    </div>

                    <button
                      onClick={handleSubmit}
                      disabled={loading || !form.name || !form.email || !form.service}
                      className="btn-primary w-full justify-center disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <>
                          <div className="w-4 h-4 border border-white border-t-transparent rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Booking Request
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                          </svg>
                        </>
                      )}
                    </button>

                    <p className="text-[#3A3A3A] text-xs leading-relaxed">
                      Submitting opens WhatsApp with your booking details pre-filled. 
                      We respond within 24 hours. For urgent requests, WhatsApp us directly.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Info sidebar */}
            <div className="lg:col-span-2 space-y-10">
              <div
                className="opacity-0"
                style={{ animation: 'fadeUp 0.8s ease 0.6s forwards' }}
              >
                <span className="section-label block mb-8">Get In Touch</span>

                {/* Quick contact */}
                <div className="space-y-6 mb-12">
                  <a
                    href="https://wa.me/201000000000?text=Hi%20STRADA%2C%20I%27d%20like%20to%20book%20a%20session."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-10 h-10 border border-[#1A1A1A] flex items-center justify-center group-hover:border-[#DA0600] transition-colors flex-shrink-0">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="#C8C8C8" className="group-hover:fill-[#DA0600] transition-colors">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-[#F5F5F5] text-sm group-hover:text-[#DA0600] transition-colors">WhatsApp</p>
                      <p className="text-[#3A3A3A] text-xs">Fastest response</p>
                    </div>
                  </a>

                  <a
                    href="https://instagram.com/stradahouse"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-10 h-10 border border-[#1A1A1A] flex items-center justify-center group-hover:border-[#DA0600] transition-colors flex-shrink-0">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="#C8C8C8" className="group-hover:fill-[#DA0600] transition-colors">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-[#F5F5F5] text-sm group-hover:text-[#DA0600] transition-colors">@stradahouse</p>
                      <p className="text-[#3A3A3A] text-xs">Follow & DM</p>
                    </div>
                  </a>

                  <a
                    href="mailto:hello@stradahouse.com"
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-10 h-10 border border-[#1A1A1A] flex items-center justify-center group-hover:border-[#DA0600] transition-colors flex-shrink-0">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C8C8C8" strokeWidth="1.5" className="group-hover:stroke-[#DA0600] transition-colors">
                        <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-[#F5F5F5] text-sm group-hover:text-[#DA0600] transition-colors">hello@stradahouse.com</p>
                      <p className="text-[#3A3A3A] text-xs">General & partnerships</p>
                    </div>
                  </a>
                </div>

                {/* Location */}
                <div className="border-t border-[#1A1A1A] pt-8">
                  <span className="section-label block mb-4">Location</span>
                  <p className="text-[#C8C8C8] text-sm leading-relaxed mb-1">New Cairo, Egypt</p>
                  <p className="text-[#3A3A3A] text-xs leading-relaxed">
                    Exact address shared upon booking confirmation.
                  </p>
                </div>

                {/* Hours */}
                <div className="border-t border-[#1A1A1A] pt-8 mt-8">
                  <span className="section-label block mb-4">Availability</span>
                  <div className="space-y-2">
                    {[
                      { day: 'Sat – Thu', hours: '9:00 AM – 11:00 PM' },
                      { day: 'Friday', hours: '12:00 PM – 11:00 PM' },
                    ].map((h) => (
                      <div key={h.day} className="flex justify-between">
                        <span className="text-[#3A3A3A] text-xs" style={{ fontFamily: 'Barlow Condensed, sans-serif' }}>{h.day}</span>
                        <span className="text-[#C8C8C8] text-xs" style={{ fontFamily: 'Barlow Condensed, sans-serif' }}>{h.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
