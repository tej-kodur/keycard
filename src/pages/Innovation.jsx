import { Link } from 'react-router-dom'

const FOCUS_AREAS = [
  {
    title: 'Robotic Systems in Healthcare',
    desc: 'From surgical assist robots to rehabilitation exoskeletons and automated pharmacy dispensing — we are building the clinical validation and workflow frameworks for the next generation of robotic healthcare tools.',
    status: 'Active',
    statusColor: 'bg-teal/20 text-teal',
    icon: '🤖',
  },
  {
    title: 'AI-Assisted Diagnostics',
    desc: 'Partnering with AI companies to validate diagnostic algorithms against clinical gold standards — from ICU early warning systems to radiology AI tools and ECG interpretation engines.',
    status: 'Active',
    statusColor: 'bg-teal/20 text-teal',
    icon: '🧠',
  },
  {
    title: 'Remote Patient Monitoring',
    desc: 'Designing and validating wearable-based monitoring systems that extend the clinical reach of care teams beyond hospital walls, with a focus on post-operative, chronic disease, and critical care populations.',
    status: 'Active',
    statusColor: 'bg-teal/20 text-teal',
    icon: '📡',
  },
  {
    title: 'Digital Anaesthesia & Critical Care',
    desc: 'Building next-generation anaesthesia information management systems (AIMS), ventilator data integration platforms, and ICU decision support tools grounded in critical care expertise.',
    status: 'In Development',
    statusColor: 'bg-steel/20 text-steel',
    icon: '💊',
  },
  {
    title: 'Clinical Simulation & Training',
    desc: 'Leveraging VR, AR, and AI to create high-fidelity clinical simulation environments for medical education, procedure training, and team communication drills.',
    status: 'Exploratory',
    statusColor: 'bg-muted/20 text-muted',
    icon: '🎓',
  },
]

const APPROACH = [
  {
    step: '01',
    title: 'Clinical Problem Framing',
    desc: 'Every project begins at the bedside — identifying the real pain point, the clinical context, and the outcome we need to move.',
  },
  {
    step: '02',
    title: 'Technology Scouting',
    desc: 'We identify and evaluate the most promising technologies — from robotics to AI models to novel materials — that could address the problem.',
  },
  {
    step: '03',
    title: 'Clinical Validation Design',
    desc: 'We design robust validation frameworks that give innovators the clinical evidence they need for regulatory and market success.',
  },
  {
    step: '04',
    title: 'Partner Co-Development',
    desc: 'We bring together clinical, engineering, and commercial expertise to co-develop solutions that are technically excellent and clinically sound.',
  },
  {
    step: '05',
    title: 'Market & Regulatory Pathway',
    desc: 'We guide innovations through the regulatory landscape and support go-to-market strategy in India and international markets.',
  },
]

export default function Innovation() {
  return (
    <main className="pt-16">
      {/* ── HERO ── */}
      <section className="bg-gradient-hero section-py">
        <div className="section-container text-center">
          <span className="section-tag text-cyan/80 border-cyan/30 bg-cyan/10">Innovation</span>
          <h1 className="font-display font-black text-white text-4xl sm:text-5xl lg:text-6xl mt-4 mb-6 max-w-3xl mx-auto leading-tight">
            Pioneering the Future of <span className="text-gradient">Clinical Technology</span>
          </h1>
          <p className="font-body text-white/70 text-lg max-w-2xl mx-auto leading-relaxed">
            At Keycore, innovation is not a department — it's our operating model. We actively develop,
            validate, and commercialise breakthrough healthcare technologies across five focus areas.
          </p>
        </div>
      </section>

      {/* ── APPROACH ── */}
      <section className="section-py bg-white">
        <div className="section-container">
          <div className="text-center mb-12">
            <span className="section-tag">Our Methodology</span>
            <h2 className="section-title mt-3">How we turn clinical insights into innovations</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {APPROACH.map(({ step, title, desc }) => (
              <div key={step} className="relative">
                <div className="card p-5 h-full">
                  <div className="font-display font-black text-3xl text-teal/20 mb-2">{step}</div>
                  <h3 className="font-display font-bold text-slate text-sm mb-2">{title}</h3>
                  <p className="font-body text-muted text-xs leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOCUS AREAS ── */}
      <section className="section-py bg-page">
        <div className="section-container">
          <div className="text-center mb-12">
            <span className="section-tag">Focus Areas</span>
            <h2 className="section-title mt-3">Where we're building the future</h2>
            <p className="section-sub mx-auto">
              Our active innovation portfolio spans robotics, AI, remote monitoring, and clinical simulation.
            </p>
          </div>
          <div className="space-y-6">
            {FOCUS_AREAS.map(({ title, desc, status, statusColor, icon }) => (
              <div key={title} className="card p-6 flex flex-col sm:flex-row gap-4 items-start">
                <div className="text-4xl flex-shrink-0">{icon}</div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h3 className="font-display font-bold text-slate text-lg">{title}</h3>
                    <span className={`text-xs font-body font-semibold px-2.5 py-0.5 rounded-full ${statusColor}`}>
                      {status}
                    </span>
                  </div>
                  <p className="font-body text-muted text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ROBOTIC ENGINEER CALLOUT ── */}
      <section className="section-py bg-navy">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <span className="section-tag text-cyan/80 border-cyan/30 bg-cyan/10">We're Hiring</span>
              <h2 className="font-display font-black text-white text-3xl sm:text-4xl mt-3 mb-4">
                Join the Robotic Innovation Team
              </h2>
              <p className="font-body text-white/70 leading-relaxed mb-6">
                We are actively building our robotics division and looking for talented engineers to join
                our growing team. If you're passionate about applying robotics to solve real clinical
                challenges, we want to hear from you.
              </p>
              <div className="flex gap-3">
                <Link to="/careers" className="btn-primary">View Open Roles →</Link>
                <Link to="/contact" className="btn-outline-white">Talk to Us</Link>
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <div className="font-display font-bold text-cyan mb-4">Current Focus: Robotic Engineer</div>
              <ul className="space-y-3">
                {[
                  'Develop and test robotic systems for clinical environments',
                  'Collaborate with clinicians on usability and safety requirements',
                  'Design control systems for precision surgical/care applications',
                  'Contribute to validation protocols and clinical evidence',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 font-body text-sm text-white/70">
                    <svg className="w-4 h-4 text-teal flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="section-py bg-teal text-center text-white">
        <div className="section-container">
          <h2 className="font-display font-black text-white text-3xl sm:text-4xl mb-4">
            Have an innovation challenge to solve?
          </h2>
          <p className="font-body text-white/80 text-lg max-w-lg mx-auto mb-8">
            Whether you're validating a concept or scaling a product, Keycore's innovation team can accelerate your journey.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-2 bg-white text-teal font-display font-bold px-8 py-3.5 rounded-lg hover:bg-teal-light transition-colors">
            Start the Conversation →
          </Link>
        </div>
      </section>
    </main>
  )
}
