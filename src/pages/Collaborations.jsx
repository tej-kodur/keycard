import { Link } from 'react-router-dom'

const PARTNER_TYPES = [
  {
    icon: '🏭',
    title: 'Medical Device & Equipment Manufacturers',
    desc: 'Partner with us for clinical needs analysis, validation study design, human factors input, and regulatory documentation. We become your embedded clinical team.',
    examples: 'Ventilators, monitoring equipment, surgical instruments, diagnostic devices',
  },
  {
    icon: '💊',
    title: 'Pharmaceutical & Biotech Companies',
    desc: 'Collaborate on clinical trial design, investigator identification, site management, and data interpretation for drugs and biologics targeting ICU or perioperative settings.',
    examples: 'Sedatives, analgesics, haemodynamic agents, anaesthetic drugs',
  },
  {
    icon: '🤖',
    title: 'Health Tech & AI Startups',
    desc: 'Validate your algorithms, design clinical workflows, test with real clinicians, and build the clinical evidence package you need for regulatory and commercial success.',
    examples: 'AI diagnostics, remote monitoring, EMR tools, decision support systems',
  },
  {
    icon: '🎓',
    title: 'Academic & Research Institutions',
    desc: 'Co-investigate clinical questions, co-author publications, share data insights, and access our clinical network for multi-site research programs.',
    examples: 'Medical colleges, research hospitals, university labs',
  },
  {
    icon: '🏥',
    title: 'Hospitals & Health Systems',
    desc: 'Implement innovation programs, evaluate new technologies, design quality improvement initiatives, and build clinical research capacity within your institution.',
    examples: 'Tertiary care hospitals, specialty centres, hospital chains',
  },
  {
    icon: '💰',
    title: 'Investors & Accelerators',
    desc: 'Access Keycore\'s clinical due diligence services to evaluate healthcare investments, stress-test clinical claims, and identify the best clinical development path for portfolio companies.',
    examples: 'HealthTech VCs, impact investors, healthcare accelerators',
  },
]

const HOW = [
  {
    num: '01',
    title: 'Initial Conversation',
    desc: 'We start with a no-obligation call to understand your project, goals, and where clinical partnership could add the most value.',
  },
  {
    num: '02',
    title: 'Scope & Proposal',
    desc: 'We develop a tailored collaboration proposal outlining the scope, team, timeline, and commercial terms.',
  },
  {
    num: '03',
    title: 'Partnership Agreement',
    desc: 'We formalise the relationship with clear IP ownership, confidentiality, and performance milestones.',
  },
  {
    num: '04',
    title: 'Active Collaboration',
    desc: 'Embedded clinical expertise meets your team in the way that works best — on-site, remote, or hybrid.',
  },
  {
    num: '05',
    title: 'Outcome Review',
    desc: 'We measure and review outcomes against agreed milestones and discuss how to extend or evolve the partnership.',
  },
]

const CURRENT = [
  { area: 'Robotic-assisted ICU procedures', status: 'Seeking partners', color: 'text-teal' },
  { area: 'AI early warning systems for sepsis', status: 'Validation partner needed', color: 'text-teal' },
  { area: 'Wearable post-operative monitoring', status: 'Co-development open', color: 'text-teal' },
  { area: 'Digital anaesthesia records platform', status: 'Hospital pilot sites sought', color: 'text-steel' },
  { area: 'Pain management innovation', status: 'Research collaboration', color: 'text-steel' },
]

export default function Collaborations() {
  return (
    <main className="pt-16">
      {/* ── HERO ── */}
      <section className="bg-gradient-hero section-py">
        <div className="section-container text-center">
          <span className="section-tag text-cyan/80 border-cyan/30 bg-cyan/10">Collaborate</span>
          <h1 className="font-display font-black text-white text-4xl sm:text-5xl lg:text-6xl mt-4 mb-6 max-w-3xl mx-auto leading-tight">
            Build Better Healthcare. <span className="text-gradient">Together.</span>
          </h1>
          <p className="font-body text-white/70 text-lg max-w-2xl mx-auto leading-relaxed">
            Keycore believes the best healthcare innovations emerge from deep, trust-based collaborations between
            clinicians, technologists, researchers, and industry. We're actively seeking partners across every stage
            of the innovation lifecycle.
          </p>
        </div>
      </section>

      {/* ── WHO WE PARTNER WITH ── */}
      <section className="section-py bg-page">
        <div className="section-container">
          <div className="text-center mb-12">
            <span className="section-tag">Partnership Types</span>
            <h2 className="section-title mt-3">Who we collaborate with</h2>
            <p className="section-sub mx-auto">
              Six types of partnerships — each designed to unlock clinical value at a different point in the healthcare innovation chain.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PARTNER_TYPES.map(({ icon, title, desc, examples }) => (
              <div key={title} className="card card-hover-teal p-6">
                <div className="text-3xl mb-3">{icon}</div>
                <h3 className="font-display font-bold text-slate text-base mb-2">{title}</h3>
                <p className="font-body text-muted text-sm leading-relaxed mb-3">{desc}</p>
                <div className="text-xs font-body text-muted bg-page rounded-lg px-3 py-2">
                  <span className="font-semibold text-slate">Examples: </span>
                  {examples}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CURRENT OPPORTUNITIES ── */}
      <section className="section-py bg-white">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <span className="section-tag">Open Now</span>
              <h2 className="section-title mt-3 mb-5">Current collaboration opportunities</h2>
              <p className="font-body text-muted mb-6 leading-relaxed">
                We are actively seeking partners for the following programs. If any of these align with your work,
                let's start a conversation.
              </p>
              <div className="space-y-3">
                {CURRENT.map(({ area, status, color }) => (
                  <div key={area} className="flex items-start gap-3 p-4 bg-page rounded-xl border border-slate/10">
                    <div className="w-2 h-2 rounded-full bg-teal flex-shrink-0 mt-1.5" />
                    <div className="flex-1">
                      <div className="font-body font-semibold text-slate text-sm">{area}</div>
                      <div className={`font-body text-xs mt-0.5 ${color}`}>{status}</div>
                    </div>
                  </div>
                ))}
              </div>
              <Link to="/contact" className="btn-primary mt-6 inline-flex">
                Express Interest →
              </Link>
            </div>

            {/* How it works */}
            <div>
              <span className="section-tag">Process</span>
              <h2 className="section-title mt-3 mb-6">How a collaboration begins</h2>
              <div className="space-y-4">
                {HOW.map(({ num, title, desc }) => (
                  <div key={num} className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-navy text-cyan flex items-center justify-center font-display font-black text-sm flex-shrink-0">
                      {num}
                    </div>
                    <div>
                      <div className="font-display font-bold text-slate mb-0.5">{title}</div>
                      <div className="font-body text-muted text-sm leading-relaxed">{desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHAT WE OFFER ── */}
      <section className="section-py bg-navy">
        <div className="section-container">
          <div className="text-center mb-12">
            <span className="section-tag text-cyan/80 border-cyan/30 bg-cyan/10">What Partners Get</span>
            <h2 className="font-display font-black text-white text-3xl sm:text-4xl mt-3">
              The Keycore partnership advantage
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '🩺', label: 'Specialist Clinical Input', sub: 'ICU and anaesthesia expertise embedded in your team' },
              { icon: '🔗', label: 'Network Access', sub: 'Connections to hospitals, investigators, and key opinion leaders' },
              { icon: '📊', label: 'Research Capability', sub: 'Study design, IRB support, and clinical data analysis' },
              { icon: '🌏', label: 'India Market Expertise', sub: 'Deep understanding of Indian healthcare systems and regulatory landscape' },
            ].map(({ icon, label, sub }) => (
              <div key={label} className="bg-white/5 border border-white/10 rounded-xl p-5 text-center">
                <div className="text-3xl mb-3">{icon}</div>
                <div className="font-display font-bold text-white text-sm mb-1">{label}</div>
                <div className="font-body text-white/50 text-xs leading-relaxed">{sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="section-py bg-teal text-white text-center">
        <div className="section-container">
          <h2 className="font-display font-black text-white text-3xl sm:text-4xl mb-4">
            Ready to explore a collaboration?
          </h2>
          <p className="font-body text-white/80 text-lg max-w-lg mx-auto mb-8">
            The best partnerships start with a simple conversation. Reach out and let's explore what's possible.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-2 bg-white text-teal font-display font-bold px-8 py-3.5 rounded-lg hover:bg-teal-light transition-colors">
            Start a Conversation →
          </Link>
        </div>
      </section>
    </main>
  )
}
