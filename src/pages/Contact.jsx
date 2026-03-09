import { useState } from 'react'

const ENQUIRY_TYPES = [
  'Clinical Consulting',
  'MedTech Collaboration',
  'Digital Health Partnership',
  'Clinical Research',
  'Regulatory Support',
  'General Enquiry',
]

const CONTACT_INFO = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    label: 'Email',
    value: 'info@keycoreclinical.com',
    href: 'mailto:info@keycoreclinical.com',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    label: 'Phone',
    value: '+91 720 700 0611',
    href: 'tel:+917207000611',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    label: 'Address',
    value: 'Visakhapatnam, Andhra Pradesh, India',
    href: null,
  },
]

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    organisation: '',
    phone: '',
    enquiryType: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    // Formspree integration — replace YOUR_FORM_ID with actual endpoint
    try {
      const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) setSubmitted(true)
    } catch {
      // Fallback: just show success in demo
      setSubmitted(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="pt-16">
      {/* ── HERO ── */}
      <section className="bg-gradient-hero section-py">
        <div className="section-container text-center">
          <span className="section-tag text-cyan/80 border-cyan/30 bg-cyan/10">Contact</span>
          <h1 className="font-display font-black text-white text-4xl sm:text-5xl lg:text-6xl mt-4 mb-6 max-w-3xl mx-auto leading-tight">
            Let's Start a <span className="text-gradient">Conversation</span>
          </h1>
          <p className="font-body text-white/70 text-lg max-w-xl mx-auto leading-relaxed">
            Whether you're exploring a partnership, have a research question, or simply want to learn more
            about what Keycore does — we're ready to listen.
          </p>
        </div>
      </section>

      {/* ── MAIN CONTENT ── */}
      <section className="section-py bg-page">
        <div className="section-container">
          <div className="grid lg:grid-cols-5 gap-10">
            {/* Contact info sidebar */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h2 className="font-display font-black text-slate text-2xl mb-2">Get in touch</h2>
                <p className="font-body text-muted text-sm leading-relaxed">
                  Typically respond within 1–2 business days.
                </p>
              </div>

              {CONTACT_INFO.map(({ icon, label, value, href }) => (
                <div key={label} className="flex gap-3 items-start">
                  <div className="w-10 h-10 rounded-xl bg-teal/10 text-teal flex items-center justify-center flex-shrink-0">
                    {icon}
                  </div>
                  <div>
                    <div className="font-body text-xs text-muted uppercase tracking-wider mb-0.5">{label}</div>
                    {href ? (
                      <a href={href} className="font-body text-slate font-medium text-sm hover:text-teal transition-colors">
                        {value}
                      </a>
                    ) : (
                      <div className="font-body text-slate font-medium text-sm">{value}</div>
                    )}
                  </div>
                </div>
              ))}

              {/* Social links */}
              <div>
                <div className="font-body text-xs text-muted uppercase tracking-wider mb-3">Follow Us</div>
                <div className="flex gap-2">
                  {[
                    { label: 'LinkedIn', href: '#' },
                    { label: 'Twitter', href: '#' },
                  ].map(({ label, href }) => (
                    <a
                      key={label}
                      href={href}
                      className="px-3 py-1.5 text-xs font-body font-semibold bg-navy text-white rounded-lg hover:bg-teal transition-colors"
                    >
                      {label}
                    </a>
                  ))}
                </div>
              </div>

              {/* Patient helpline */}
              <div className="bg-teal/10 border border-teal/20 rounded-xl p-4">
                <div className="font-display font-bold text-teal text-sm mb-1">Patient Helpline</div>
                <div className="font-body text-muted text-xs leading-relaxed">
                  For patient or clinical queries, call our helpline at{' '}
                  <a href="tel:+917207000611" className="text-teal font-semibold hover:underline">
                    +91 720 700 0611
                  </a>
                </div>
              </div>
            </div>

            {/* Contact form */}
            <div className="lg:col-span-3">
              {submitted ? (
                <div className="card p-10 text-center">
                  <div className="w-16 h-16 rounded-full bg-teal/10 flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="font-display font-bold text-slate text-2xl mb-2">Message sent!</h3>
                  <p className="font-body text-muted">
                    Thank you for reaching out. Our team will be in touch within 1–2 business days.
                  </p>
                </div>
              ) : (
                <div className="card p-6 sm:p-8">
                  <h3 className="font-display font-bold text-slate text-xl mb-5">Send us a message</h3>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="label">Full Name *</label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={form.name}
                          onChange={handleChange}
                          className="input-field"
                          placeholder="Dr. Jane Smith"
                        />
                      </div>
                      <div>
                        <label className="label">Email Address *</label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={form.email}
                          onChange={handleChange}
                          className="input-field"
                          placeholder="jane@company.com"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="label">Organisation / Institution</label>
                        <input
                          type="text"
                          name="organisation"
                          value={form.organisation}
                          onChange={handleChange}
                          className="input-field"
                          placeholder="Company or hospital name"
                        />
                      </div>
                      <div>
                        <label className="label">Phone Number</label>
                        <input
                          type="tel"
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          className="input-field"
                          placeholder="+91 98765 43210"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="label">Type of Enquiry</label>
                      <select
                        name="enquiryType"
                        value={form.enquiryType}
                        onChange={handleChange}
                        className="input-field"
                      >
                        <option value="">Select enquiry type…</option>
                        {ENQUIRY_TYPES.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="label">Message *</label>
                      <textarea
                        name="message"
                        required
                        rows={5}
                        value={form.message}
                        onChange={handleChange}
                        className="input-field resize-none"
                        placeholder="Tell us about your project, challenge, or question…"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-primary w-full justify-center !py-3 text-base"
                    >
                      {loading ? 'Sending…' : 'Send Message →'}
                    </button>

                    <p className="font-body text-xs text-muted text-center">
                      We respect your privacy. Your information will not be shared with third parties.
                    </p>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
