import { useState } from 'react'

const JOB = {
  id: 'robotic-engineer',
  title: 'Robotic Engineer',
  department: 'Innovation & Technology',
  location: 'Visakhapatnam, AP, India',
  type: 'Full-Time',
  experience: '2–5 Years',
  postedDate: 'March 2025',
  summary:
    'We are seeking a skilled Robotic Engineer to join our rapidly growing Innovation division. You will work at the exciting intersection of robotics and clinical medicine — designing, developing, and validating robotic systems intended for healthcare applications under the guidance of practising clinicians.',
  responsibilities: [
    'Design, develop, and test robotic systems for clinical and healthcare environments',
    'Collaborate closely with clinicians to translate medical requirements into engineering specifications',
    'Develop control systems and algorithms for precision, safety, and reliability in medical-grade applications',
    'Build prototypes and conduct iterative testing cycles with clinical feedback',
    'Contribute to clinical validation protocols, documentation, and regulatory submissions',
    'Troubleshoot hardware and software issues across mechanical, electrical, and software systems',
    'Stay current with advances in medical robotics, surgical robots, rehabilitation systems, and automation',
    'Support IP documentation and patent filings where relevant',
  ],
  requirements: [
    "Bachelor's or Master's degree in Robotics, Mechatronics, Mechanical Engineering, Electrical Engineering, or a closely related field",
    '2–5 years of hands-on experience in robotic system design and development',
    'Proficiency in ROS (Robot Operating System) or similar robotics middleware',
    'Strong programming skills in Python, C++, or MATLAB',
    'Experience with embedded systems, microcontrollers (Arduino, Raspberry Pi, STM32)',
    'Familiarity with CAD/CAM tools (SolidWorks, CATIA, or equivalent)',
    'Understanding of control theory, kinematics, and dynamics',
    'Excellent problem-solving and communication skills',
  ],
  niceToHave: [
    'Exposure to medical device development or healthcare environments',
    'Knowledge of ISO 13485, IEC 62304, or other medical device standards',
    'Experience with computer vision, sensor fusion, or AI integration',
    'Prior work on surgical or rehabilitation robotics',
  ],
  benefits: [
    'Work directly alongside practising clinicians on real-world healthcare challenges',
    'Competitive compensation package',
    'Access to Keycore\'s partner network of hospitals, research institutions, and industry players',
    'Structured mentorship and professional development support',
    'A collaborative, mission-driven environment in a fast-growing clinical innovation firm',
  ],
}

const WHY_JOIN = [
  {
    icon: '🏥',
    title: 'Mission-Driven Work',
    desc: 'Every project has a direct line to improved patient outcomes and healthcare delivery.',
  },
  {
    icon: '🤝',
    title: 'Clinician Collaboration',
    desc: 'Work side-by-side with practising specialists — a rare opportunity in engineering careers.',
  },
  {
    icon: '🚀',
    title: 'Early-Stage Impact',
    desc: 'Join at a pivotal growth phase and help shape the direction of the company.',
  },
  {
    icon: '📈',
    title: 'Career Growth',
    desc: 'Defined pathways, structured mentorship, and access to an unparalleled network.',
  },
]

export default function Careers() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    linkedin: '',
    coverLetter: '',
    resume: null,
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [fileError, setFileError] = useState('')

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleFile = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const allowed = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
    if (!allowed.includes(file.type)) {
      setFileError('Please upload a PDF or Word document (.pdf, .doc, .docx)')
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      setFileError('File size must be under 5 MB')
      return
    }
    setFileError('')
    setForm({ ...form, resume: file })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.resume) { setFileError('Please attach your resume'); return }
    setLoading(true)
    // Formspree / custom endpoint integration — replace YOUR_FORM_ID
    try {
      const data = new FormData()
      Object.entries(form).forEach(([k, v]) => data.append(k, v))
      data.append('role', JOB.title)
      await fetch('https://formspree.io/f/YOUR_FORM_ID', { method: 'POST', body: data })
      setSubmitted(true)
    } catch {
      setSubmitted(true) // Demo fallback
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="pt-16">
      {/* ── HERO ── */}
      <section className="bg-gradient-hero section-py">
        <div className="section-container text-center">
          <span className="section-tag text-cyan/80 border-cyan/30 bg-cyan/10">Careers</span>
          <h1 className="font-display font-black text-white text-4xl sm:text-5xl lg:text-6xl mt-4 mb-6 max-w-3xl mx-auto leading-tight">
            Build Careers That <span className="text-gradient">Matter</span>
          </h1>
          <p className="font-body text-white/70 text-lg max-w-xl mx-auto leading-relaxed">
            Join a team where your work has a direct, measurable impact on healthcare. At Keycore,
            we're building the future of clinical innovation — and we need exceptional people.
          </p>
        </div>
      </section>

      {/* ── WHY JOIN ── */}
      <section className="section-py bg-white">
        <div className="section-container">
          <div className="text-center mb-10">
            <span className="section-tag">Why Keycore</span>
            <h2 className="section-title mt-3">Why work with us</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_JOIN.map(({ icon, title, desc }) => (
              <div key={title} className="card p-5 text-center">
                <div className="text-3xl mb-3">{icon}</div>
                <div className="font-display font-bold text-slate mb-1">{title}</div>
                <div className="font-body text-muted text-sm leading-relaxed">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── JOB LISTING ── */}
      <section className="section-py bg-page">
        <div className="section-container">
          <div className="text-center mb-10">
            <span className="section-tag">Open Role</span>
            <h2 className="section-title mt-3">Current Opening</h2>
          </div>

          <div className="max-w-4xl mx-auto">
            {/* Job header */}
            <div className="card p-6 sm:p-8 mb-6">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <h3 className="font-display font-black text-slate text-2xl sm:text-3xl">{JOB.title}</h3>
                  <div className="font-body text-teal font-semibold text-sm mt-0.5">{JOB.department}</div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="badge">{JOB.type}</span>
                  <span className="badge">{JOB.location}</span>
                  <span className="badge">{JOB.experience}</span>
                </div>
              </div>
              <p className="font-body text-muted leading-relaxed">{JOB.summary}</p>
            </div>

            {/* Job details */}
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="card p-6">
                <h4 className="font-display font-bold text-slate mb-4">Key Responsibilities</h4>
                <ul className="space-y-2">
                  {JOB.responsibilities.map((r) => (
                    <li key={r} className="flex items-start gap-2.5 font-body text-sm text-muted">
                      <svg className="w-4 h-4 text-teal flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {r}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-6">
                <div className="card p-6">
                  <h4 className="font-display font-bold text-slate mb-4">Requirements</h4>
                  <ul className="space-y-2">
                    {JOB.requirements.map((r) => (
                      <li key={r} className="flex items-start gap-2.5 font-body text-sm text-muted">
                        <span className="text-teal font-bold flex-shrink-0">·</span>
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="card p-6">
                  <h4 className="font-display font-bold text-slate mb-4">Nice to Have</h4>
                  <ul className="space-y-2">
                    {JOB.niceToHave.map((r) => (
                      <li key={r} className="flex items-start gap-2.5 font-body text-sm text-muted">
                        <span className="text-steel font-bold flex-shrink-0">·</span>
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Benefits */}
            <div className="card p-6 mb-8 bg-navy">
              <h4 className="font-display font-bold text-white mb-4">What We Offer</h4>
              <div className="grid sm:grid-cols-2 gap-3">
                {JOB.benefits.map((b) => (
                  <div key={b} className="flex items-start gap-2 font-body text-sm text-white/70">
                    <svg className="w-4 h-4 text-cyan flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {b}
                  </div>
                ))}
              </div>
            </div>

            {/* APPLICATION FORM */}
            <div className="card p-6 sm:p-8" id="apply">
              <h3 className="font-display font-bold text-slate text-xl mb-1">Apply for {JOB.title}</h3>
              <p className="font-body text-muted text-sm mb-6">
                Please fill out the form below. Resume upload is required (PDF or Word, max 5 MB).
              </p>

              {submitted ? (
                <div className="text-center py-10">
                  <div className="w-16 h-16 rounded-full bg-teal/10 flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h4 className="font-display font-bold text-slate text-xl mb-2">Application Received!</h4>
                  <p className="font-body text-muted">
                    Thank you for applying. Our HR team will review your application and be in touch within 5–7 business days.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" encType="multipart/form-data">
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
                        placeholder="Your full name"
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
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="label">Phone Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={form.phone}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                    <div>
                      <label className="label">LinkedIn Profile</label>
                      <input
                        type="url"
                        name="linkedin"
                        value={form.linkedin}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="https://linkedin.com/in/…"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="label">Cover Letter / Why Keycore?</label>
                    <textarea
                      name="coverLetter"
                      rows={4}
                      value={form.coverLetter}
                      onChange={handleChange}
                      className="input-field resize-none"
                      placeholder="Tell us why you're excited about this role and what you'd bring to the team…"
                    />
                  </div>

                  <div>
                    <label className="label">Resume / CV *</label>
                    <div className="mt-1">
                      <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-slate/20 rounded-lg cursor-pointer hover:border-teal/50 hover:bg-teal/5 transition-colors bg-white">
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                          <svg className="w-8 h-8 mb-2 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                          </svg>
                          {form.resume ? (
                            <p className="text-sm text-teal font-medium">{form.resume.name}</p>
                          ) : (
                            <>
                              <p className="text-sm font-body text-muted">
                                <span className="text-teal font-semibold">Click to upload</span> or drag and drop
                              </p>
                              <p className="text-xs font-body text-muted mt-1">PDF, DOC, DOCX — max 5 MB</p>
                            </>
                          )}
                        </div>
                        <input type="file" className="hidden" accept=".pdf,.doc,.docx" onChange={handleFile} />
                      </label>
                      {fileError && <p className="text-red-500 text-xs mt-1 font-body">{fileError}</p>}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary w-full justify-center !py-3 text-base"
                  >
                    {loading ? 'Submitting…' : 'Submit Application →'}
                  </button>

                  <p className="font-body text-xs text-muted text-center">
                    We respect your privacy. Application data is used solely for recruitment purposes.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── NOT YOUR ROLE ── */}
      <section className="section-py bg-navy text-center">
        <div className="section-container">
          <h2 className="font-display font-black text-white text-2xl sm:text-3xl mb-3">
            Don't see the right role?
          </h2>
          <p className="font-body text-white/60 max-w-lg mx-auto mb-6">
            We're always looking for exceptional talent. Send us your CV and a brief note about how you'd
            like to contribute to healthcare innovation.
          </p>
          <a
            href="mailto:careers@keycoreclinical.com"
            className="btn-primary"
          >
            Send Open Application →
          </a>
        </div>
      </section>
    </main>
  )
}
