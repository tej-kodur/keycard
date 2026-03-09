import { Link } from 'react-router-dom'

const SERVICES = [
  {
    id: 'clinical-consulting',
    icon: '🩺',
    title: 'Clinical Consulting',
    tagline: 'Bedside insight for smarter decisions',
    description:
      'Our clinical consulting practice brings practising specialist physicians into your product, strategy, or research process. We provide the clinical lens that reduces guesswork, shortens development cycles, and protects against costly post-launch failures.',
    deliverables: [
      'Clinical needs assessment and gap analysis',
      'Product-market fit validation with frontline clinicians',
      'Clinical workflow mapping and friction point identification',
      'Input on clinical trial design and endpoints',
      'Physician advisory board formation and facilitation',
    ],
    ideal: 'MedTech companies, digital health startups, pharma R&D teams',
    color: 'bg-teal/10 text-teal border-teal/20',
    accent: 'bg-teal',
  },
  {
    id: 'medtech-collaboration',
    icon: '⚙️',
    title: 'MedTech Collaboration',
    tagline: 'Co-develop devices that work in the real world',
    description:
      'We co-develop medical devices and healthcare technologies as embedded clinical partners. From wearables to robotic surgical assistants, we ensure clinical accuracy, usability, and workflow compatibility from the first prototype to regulatory submission.',
    deliverables: [
      'Early-stage clinical requirements documentation',
      'Human factors and usability testing with clinical staff',
      'Clinical validation study design and execution',
      'Regulatory documentation support (IFU, clinical evaluation reports)',
      'Post-market clinical follow-up protocols',
    ],
    ideal: 'Device manufacturers, hardware startups, research institutions',
    color: 'bg-steel/10 text-steel border-steel/20',
    accent: 'bg-steel',
  },
  {
    id: 'digital-health',
    icon: '💻',
    title: 'Digital Health Solutions',
    tagline: 'AI & software that clinicians actually use',
    description:
      'We partner with software companies and in-house teams to build clinical-grade digital health tools — AI diagnostic assistants, remote patient monitoring platforms, EMR integrations, and patient-facing mobile applications — validated against real clinical workflows.',
    deliverables: [
      'Clinical use case definition and priority mapping',
      'AI/ML model validation and clinical accuracy benchmarking',
      'EHR/EMR integration consultation',
      'User testing and feedback cycles with clinician end-users',
      'Digital health regulatory strategy (SaMD classification)',
    ],
    ideal: 'Health tech companies, AI startups, hospital IT teams',
    color: 'bg-cyan/10 text-teal-dark border-cyan/20',
    accent: 'bg-cyan',
  },
  {
    id: 'clinical-research',
    icon: '🔬',
    title: 'Clinical Research Support',
    tagline: 'Rigorous research from design to publication',
    description:
      'We support academic and industry-sponsored clinical research from protocol design through data analysis and publication strategy. Our team brings both clinical expertise and research methodology to ensure studies that are rigorous, ethical, and actionable.',
    deliverables: [
      'Research protocol design and hypothesis formulation',
      'IRB/Ethics committee application support',
      'Site selection and principal investigator engagement',
      'CRF design and data collection infrastructure',
      'Statistical analysis plan and results interpretation',
    ],
    ideal: 'Academic medical centres, pharma sponsors, device makers',
    color: 'bg-teal/10 text-teal border-teal/20',
    accent: 'bg-teal-dark',
  },
  {
    id: 'regulatory',
    icon: '📋',
    title: 'Regulatory & Compliance',
    tagline: 'Navigate approvals with clinical confidence',
    description:
      'Regulatory submissions that lack clinical substance are a primary cause of delays and rejections. Keycore provides clinician-authored documentation and strategic counsel to help you navigate CDSCO, FDA, CE mark, and other regulatory pathways effectively.',
    deliverables: [
      'Clinical evaluation report (CER) drafting',
      'Risk-benefit analysis with clinical evidence synthesis',
      'Substantial equivalence and PMA clinical sections',
      'CDSCO (Indian market) registration strategy',
      'Post-market surveillance clinical report preparation',
    ],
    ideal: 'MedTech companies entering India, US, or EU markets',
    color: 'bg-steel/10 text-steel border-steel/20',
    accent: 'bg-steel',
  },
]

export default function Services() {
  return (
    <main className="pt-16">
      {/* ── HERO ── */}
      <section className="bg-gradient-hero section-py">
        <div className="section-container text-center">
          <span className="section-tag text-cyan/80 border-cyan/30 bg-cyan/10">Services</span>
          <h1 className="font-display font-black text-white text-4xl sm:text-5xl lg:text-6xl mt-4 mb-6 max-w-3xl mx-auto leading-tight">
            Five Verticals. <span className="text-gradient">One Clinical Intelligence</span> Platform.
          </h1>
          <p className="font-body text-white/70 text-lg max-w-2xl mx-auto leading-relaxed">
            Every Keycore service is designed to inject real clinical expertise into your innovation process —
            at whatever stage you need it most.
          </p>
        </div>
      </section>

      {/* ── SERVICE CARDS ── */}
      <section className="section-py bg-page">
        <div className="section-container space-y-8">
          {SERVICES.map((s, i) => (
            <div key={s.id} className={`card p-8 lg:p-10 flex flex-col lg:flex-row gap-8 ${i % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
              {/* Icon / accent */}
              <div className="lg:w-1/3 flex flex-col justify-center items-start lg:items-center">
                <div className="text-6xl mb-4">{s.icon}</div>
                <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-body font-semibold border ${s.color} mb-3`}>
                  {s.title}
                </div>
                <p className="font-display font-bold text-slate text-lg italic text-center lg:text-center">
                  "{s.tagline}"
                </p>
              </div>

              {/* Content */}
              <div className="lg:w-2/3">
                <h2 className="font-display font-black text-slate text-2xl sm:text-3xl mb-3">{s.title}</h2>
                <p className="font-body text-muted leading-relaxed mb-5">{s.description}</p>

                <div className="mb-4">
                  <div className="font-display font-bold text-slate text-sm uppercase tracking-wider mb-3">What We Deliver</div>
                  <ul className="space-y-2">
                    {s.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2.5 font-body text-sm text-muted">
                        <svg className="w-4 h-4 text-teal flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center gap-2 mt-4">
                  <span className="font-body text-xs text-muted font-semibold uppercase tracking-wide">Ideal for:</span>
                  <span className="font-body text-xs text-steel bg-steel/10 px-2 py-1 rounded-md">{s.ideal}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="section-py bg-navy text-center">
        <div className="section-container">
          <h2 className="font-display font-black text-white text-3xl sm:text-4xl mb-4">
            Not sure which service fits your needs?
          </h2>
          <p className="font-body text-white/60 text-lg max-w-lg mx-auto mb-8">
            Let's have a conversation. Most of our best partnerships started with a simple question.
          </p>
          <Link to="/contact" className="btn-primary text-base !px-8 !py-3.5">
            Speak to Our Team →
          </Link>
        </div>
      </section>
    </main>
  )
}
