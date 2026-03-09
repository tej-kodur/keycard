import { Link } from 'react-router-dom'

const VALUES = [
  {
    title: 'Clinical Integrity',
    desc: 'Every recommendation, collaboration, and product is grounded in evidence-based medicine and real clinical experience.',
    color: 'bg-teal/10 text-teal',
  },
  {
    title: 'Patient-First Design',
    desc: 'We measure success not by technological elegance but by outcomes for patients and ease of adoption by care teams.',
    color: 'bg-steel/10 text-steel',
  },
  {
    title: 'Collaborative Spirit',
    desc: 'We believe the best innovations emerge from diverse minds — clinicians, engineers, data scientists, and patients — working together.',
    color: 'bg-cyan/10 text-teal-dark',
  },
  {
    title: 'Transparent Partnership',
    desc: 'Clear communication, honest timelines, and shared ownership of outcomes are the foundations of every relationship.',
    color: 'bg-navy/10 text-navy',
  },
]

const TEAM = [
  {
    name: 'Dr. Kranthikar Chiluka',
    role: 'Founder & Director',
    specialty: 'Anaesthesiologist & Critical Care Specialist',
    bio: 'With over a decade of frontline clinical practice, Dr. Chiluka built Keycore to solve a problem he witnessed daily — healthcare technology that fails at the bedside because it was never designed with clinical reality in mind. He leads Keycore\'s strategic direction, clinical consulting portfolio, and partnership development.',
  },
]

const MILESTONES = [
  { year: '2018', event: 'Keycore Clinical Innovations founded in Visakhapatnam' },
  { year: '2019', event: 'First MedTech collaboration launched with a diagnostics partner' },
  { year: '2021', event: 'Expanded into digital health and AI-assisted clinical tools' },
  { year: '2022', event: 'Established formal research collaboration programs' },
  { year: '2023', event: 'Reached 50+ industry partnerships across India' },
  { year: '2024', event: 'Launched Robotic Process & Innovation vertical' },
]

export default function About() {
  return (
    <main className="pt-16">
      {/* ── HERO ── */}
      <section className="bg-gradient-hero section-py">
        <div className="section-container text-center">
          <span className="section-tag text-cyan/80 border-cyan/30 bg-cyan/10">Our Story</span>
          <h1 className="font-display font-black text-white text-4xl sm:text-5xl lg:text-6xl mt-4 mb-6 leading-tight max-w-3xl mx-auto">
            Built at the <span className="text-gradient">Bedside</span>,<br />Designed for the Future
          </h1>
          <p className="font-body text-white/70 text-lg max-w-2xl mx-auto leading-relaxed">
            Keycore Clinical Innovations Private Limited was founded with a single conviction:
            that the most meaningful healthcare technology comes from people who have delivered care
            — not just studied it.
          </p>
        </div>
      </section>

      {/* ── ABOUT CONTENT ── */}
      <section className="section-py bg-page">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <span className="section-tag">Who We Are</span>
              <h2 className="section-title mt-3 mb-5">A clinical innovations company unlike any other</h2>
              <div className="space-y-4 font-body text-muted leading-relaxed">
                <p>
                  Headquartered in Visakhapatnam, Andhra Pradesh, Keycore Clinical Innovations Private Limited
                  is a healthcare technology and consulting firm that sits at the intersection of clinical medicine
                  and technological innovation.
                </p>
                <p>
                  We are not a software house that learned medicine — we are clinicians who learned technology.
                  That distinction defines every service we offer, every partnership we build, and every product
                  we help bring to market.
                </p>
                <p>
                  Our team combines deep expertise in anaesthesia, critical care, and hospital operations with
                  skills in digital health, medical device development, regulatory strategy, and clinical research.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Founded', value: '2018' },
                { label: 'Headquarters', value: 'Vizag, India' },
                { label: 'Partners', value: '50+' },
                { label: 'Service Verticals', value: '5' },
              ].map(({ label, value }) => (
                <div key={label} className="card p-6 text-center">
                  <div className="font-display font-black text-3xl text-teal mb-1">{value}</div>
                  <div className="font-body text-muted text-sm">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── VISION / MISSION ── */}
      <section className="section-py bg-white">
        <div className="section-container">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-navy rounded-2xl p-8 text-white">
              <div className="w-10 h-10 rounded-lg bg-cyan/20 flex items-center justify-center mb-4">
                <svg className="w-5 h-5 text-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3 className="font-display font-bold text-xl mb-3">Our Vision</h3>
              <p className="font-body text-white/70 leading-relaxed">
                A world where healthcare innovation is always anchored in clinical reality — where every medical
                device, digital tool, and therapeutic intervention is shaped by the people who deliver care
                and the patients who receive it.
              </p>
            </div>

            <div className="bg-teal rounded-2xl p-8 text-white">
              <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center mb-4">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="font-display font-bold text-xl mb-3">Our Mission</h3>
              <p className="font-body text-white/80 leading-relaxed">
                To bridge the gap between clinical practice and healthcare technology by providing expert
                consulting, facilitating meaningful collaborations, and co-creating innovations that improve
                patient outcomes and strengthen healthcare systems.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── VALUES ── */}
      <section className="section-py bg-page">
        <div className="section-container">
          <div className="text-center mb-12">
            <span className="section-tag">Core Values</span>
            <h2 className="section-title mt-3">What we stand for</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map(({ title, desc, color }) => (
              <div key={title} className="card p-6">
                <div className={`w-10 h-10 rounded-full ${color} flex items-center justify-center mb-4`}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-display font-bold text-slate mb-2">{title}</h3>
                <p className="font-body text-muted text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LEADERSHIP ── */}
      <section className="section-py bg-white">
        <div className="section-container">
          <div className="text-center mb-12">
            <span className="section-tag">Leadership</span>
            <h2 className="section-title mt-3">The mind behind Keycore</h2>
          </div>
          {TEAM.map(({ name, role, specialty, bio }) => (
            <div key={name} className="max-w-3xl mx-auto card p-8 flex flex-col sm:flex-row gap-6 items-start">
              <div className="w-20 h-20 rounded-2xl bg-navy flex items-center justify-center flex-shrink-0">
                <span className="font-display font-black text-3xl text-cyan">
                  {name.split(' ').map(w => w[0]).slice(0,2).join('')}
                </span>
              </div>
              <div>
                <div className="font-display font-black text-slate text-xl">{name}</div>
                <div className="font-body text-teal font-semibold text-sm mb-0.5">{role}</div>
                <div className="font-body text-muted text-sm mb-3">{specialty}</div>
                <p className="font-body text-muted text-sm leading-relaxed">{bio}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── MILESTONES ── */}
      <section className="section-py bg-navy">
        <div className="section-container">
          <div className="text-center mb-12">
            <span className="section-tag text-cyan/80 border-cyan/30 bg-cyan/10">Our Journey</span>
            <h2 className="font-display font-black text-white text-3xl sm:text-4xl mt-3">Key milestones</h2>
          </div>
          <div className="max-w-2xl mx-auto space-y-0">
            {MILESTONES.map(({ year, event }, i) => (
              <div key={year} className="flex gap-6 group">
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-teal flex items-center justify-center flex-shrink-0 font-display font-black text-white text-xs">
                    {year.slice(2)}
                  </div>
                  {i < MILESTONES.length - 1 && <div className="w-0.5 flex-1 bg-white/10 my-2" />}
                </div>
                <div className="pb-8">
                  <div className="font-display font-bold text-cyan text-sm">{year}</div>
                  <div className="font-body text-white/70 text-sm mt-0.5">{event}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="section-py bg-teal text-white text-center">
        <div className="section-container">
          <h2 className="font-display font-black text-white text-3xl sm:text-4xl mb-4">Want to collaborate?</h2>
          <p className="font-body text-white/80 text-lg max-w-lg mx-auto mb-8">
            We're always open to partnerships that advance healthcare outcomes.
          </p>
          <div className="flex gap-4 justify-center flex-col sm:flex-row">
            <Link to="/contact" className="inline-flex items-center justify-center gap-2 bg-white text-teal font-display font-bold px-8 py-3.5 rounded-lg hover:bg-teal-light transition-colors">
              Get in Touch →
            </Link>
            <Link to="/collaborations" className="btn-outline-white">Collaboration Opportunities</Link>
          </div>
        </div>
      </section>
    </main>
  )
}
