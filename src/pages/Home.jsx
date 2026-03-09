import { Link } from 'react-router-dom'

const SERVICES = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
    title: 'Clinical Consulting',
    desc: 'Expert guidance from frontline physicians to de-risk your MedTech and digital health strategy.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'MedTech Collaboration',
    desc: 'Co-develop devices, wearables, and software solutions with embedded clinical oversight.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Digital Health Solutions',
    desc: 'Build AI-driven diagnostic tools, remote monitoring platforms, and patient-facing apps that work in real clinical environments.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
    title: 'Clinical Research Support',
    desc: 'Protocol design, IRB navigation, and data analysis support for academic and industry trials.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
      </svg>
    ),
    title: 'Regulatory & Compliance',
    desc: 'Navigate CDSCO, FDA, and CE mark pathways with clinician-driven documentation and strategic counsel.',
  },
]

const STATS = [
  { value: '10+', label: 'Years Clinical Experience' },
  { value: '50+', label: 'Industry Partners' },
  { value: '5', label: 'Service Verticals' },
  { value: '3', label: 'Active Research Programs' },
]

const WHY = [
  {
    title: 'Clinician-Led',
    desc: 'Our team is led by practising specialists — not just consultants. We understand care pathways because we live them.',
  },
  {
    title: 'End-to-End Partner',
    desc: 'From ideation and clinical validation through regulatory submission and market deployment, we walk every step with you.',
  },
  {
    title: 'Locally Rooted, Globally Ready',
    desc: 'Based in Visakhapatnam with networks across India and international markets, offering context-rich yet globally scalable solutions.',
  },
]

export default function Home() {
  return (
    <main>
      {/* ── HERO ── */}
      <section className="relative bg-gradient-hero min-h-[92vh] flex items-center overflow-hidden pt-16">
        {/* Decorative blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-teal/10 blur-3xl" />
          <div className="absolute bottom-0 -left-20 w-72 h-72 rounded-full bg-cyan/10 blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-steel/5 blur-3xl" />
        </div>

        <div className="section-container relative z-10 py-20 lg:py-28 text-center">
          <div className="inline-flex items-center gap-2 bg-teal/20 border border-teal/30 text-cyan text-xs font-body font-semibold px-4 py-1.5 rounded-full mb-6 tracking-wide uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-pulse" />
            Clinical Innovations Platform
          </div>

          <h1 className="font-display font-black text-white text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.08] mb-6 max-w-4xl mx-auto">
            Where Bedside Insight <br className="hidden sm:block" />
            <span className="text-gradient">Meets Breakthrough</span> Technology
          </h1>

          <p className="font-body text-white/70 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Keycore Clinical Innovations bridges real clinical experience with advanced healthcare technology —
            empowering MedTech companies, researchers, and health startups to build solutions that truly work.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/contact" className="btn-primary text-base !px-8 !py-3.5">
              Partner With Us
            </Link>
            <Link to="/services" className="btn-outline-white text-base !px-8 !py-3.5">
              Explore Services
            </Link>
          </div>

          {/* Stats row */}
          <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-2xl mx-auto">
            {STATS.map(({ value, label }) => (
              <div key={label} className="text-center">
                <div className="font-display font-black text-cyan text-3xl sm:text-4xl leading-none mb-1">{value}</div>
                <div className="font-body text-white/50 text-xs leading-tight">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES STRIP ── */}
      <section className="section-py bg-page">
        <div className="section-container">
          <div className="text-center mb-12">
            <span className="section-tag">What We Do</span>
            <h2 className="section-title mt-3">Comprehensive Clinical Innovation Services</h2>
            <p className="section-sub mx-auto">
              Five integrated service verticals that cover every stage of your healthcare innovation journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((s) => (
              <div key={s.title} className="card card-hover-teal p-6 group">
                <div className="w-12 h-12 rounded-xl bg-teal/10 text-teal flex items-center justify-center mb-4 group-hover:bg-teal group-hover:text-white transition-all duration-200">
                  {s.icon}
                </div>
                <h3 className="font-display font-bold text-slate text-lg mb-2">{s.title}</h3>
                <p className="font-body text-muted text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}

            {/* CTA card */}
            <div className="card bg-navy p-6 flex flex-col justify-between">
              <div>
                <span className="badge mb-3">All Services</span>
                <h3 className="font-display font-bold text-white text-lg mb-2">Ready to innovate together?</h3>
                <p className="font-body text-white/60 text-sm leading-relaxed">
                  Explore how Keycore's full service portfolio can accelerate your project.
                </p>
              </div>
              <Link to="/services" className="btn-primary mt-6 text-sm text-center justify-center">
                View All Services →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY KEYCORE ── */}
      <section className="section-py bg-white">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left — visual block */}
            <div className="relative">
              <div className="bg-gradient-to-br from-navy to-navy-light rounded-2xl p-8 lg:p-10 text-white">
                <div className="font-display font-black text-5xl text-cyan mb-2">Dr. Kranthikar Chiluka</div>
                <div className="text-white/70 font-body mb-6">Anaesthesiologist & Critical Care Specialist · Founder & Director</div>
                <blockquote className="font-body text-white/80 text-lg italic leading-relaxed border-l-4 border-teal pl-4">
                  "Every innovation we build starts at the bedside and works backwards through the technology — not the other way around."
                </blockquote>
                <div className="mt-8 grid grid-cols-2 gap-4">
                  {STATS.slice(0, 2).map(({ value, label }) => (
                    <div key={label} className="bg-white/10 rounded-xl p-4 text-center">
                      <div className="font-display font-black text-cyan text-2xl">{value}</div>
                      <div className="text-white/60 text-xs font-body mt-0.5">{label}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full bg-teal/20 blur-2xl" />
            </div>

            {/* Right — why us */}
            <div>
              <span className="section-tag">Why Keycore</span>
              <h2 className="section-title mt-3 mb-6">The clinical intelligence your innovation needs</h2>
              <p className="font-body text-muted mb-8 leading-relaxed">
                Most healthcare technology fails not because the engineering is wrong — but because it was never built with a clinician in the loop.
                We change that.
              </p>

              <div className="space-y-5">
                {WHY.map(({ title, desc }) => (
                  <div key={title} className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-teal/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-4 h-4 text-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <div className="font-display font-bold text-slate mb-1">{title}</div>
                      <div className="font-body text-muted text-sm leading-relaxed">{desc}</div>
                    </div>
                  </div>
                ))}
              </div>

              <Link to="/about" className="btn-primary mt-8 inline-flex">
                Our Story →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── COLLABORATION CALLOUT ── */}
      <section className="section-py bg-navy relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-teal/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-cyan/10 blur-3xl" />
        </div>
        <div className="section-container relative z-10 text-center">
          <span className="section-tag text-cyan/80 border-cyan/30 bg-cyan/10">Collaboration</span>
          <h2 className="font-display font-black text-white text-3xl sm:text-4xl lg:text-5xl mt-3 mb-4 max-w-3xl mx-auto leading-tight">
            Looking for a clinical co-development partner?
          </h2>
          <p className="font-body text-white/60 text-lg max-w-xl mx-auto mb-8">
            Whether you're a MedTech startup, pharmaceutical company, or research institution —
            Keycore is ready to collaborate at any stage.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/collaborations" className="btn-primary">Collaboration Opportunities</Link>
            <Link to="/contact" className="btn-outline-white">Get in Touch</Link>
          </div>
        </div>
      </section>

      {/* ── LATEST INSIGHTS TEASER ── */}
      <section className="section-py bg-page">
        <div className="section-container text-center">
          <span className="section-tag">Insights</span>
          <h2 className="section-title mt-3 mb-4">Thought Leadership from the Clinic</h2>
          <p className="section-sub mx-auto mb-8">
            Perspectives at the intersection of medicine, technology, and innovation — written by practising clinicians.
          </p>
          <Link to="/insights" className="btn-secondary">Read Latest Insights →</Link>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="section-py bg-teal text-white">
        <div className="section-container text-center">
          <h2 className="font-display font-black text-white text-3xl sm:text-4xl mb-4">
            Ready to build something meaningful?
          </h2>
          <p className="font-body text-white/80 text-lg max-w-lg mx-auto mb-8">
            Let's start with a conversation. Tell us your challenge — we'll help map the path forward.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-2 bg-white text-teal font-display font-bold px-8 py-3.5 rounded-lg hover:bg-teal-light transition-colors text-base">
            Start the Conversation →
          </Link>
        </div>
      </section>
    </main>
  )
}
