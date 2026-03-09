import { useState } from 'react'
import { Link } from 'react-router-dom'

const CATEGORIES = ['All', 'Clinical Insights', 'MedTech', 'Digital Health', 'Regulation', 'Research']

const ARTICLES = [
  {
    id: 1,
    category: 'Clinical Insights',
    title: 'Why Most Medical Devices Fail in the ICU — and How to Fix It',
    excerpt:
      'Intensive care is one of the most demanding environments for medical technology. Clinicians share the five most common design failures they see in ICU devices and how early clinical partnership prevents them.',
    author: 'Dr. Kranthikar Chiluka',
    date: 'February 2025',
    readTime: '6 min read',
    featured: true,
  },
  {
    id: 2,
    category: 'MedTech',
    title: 'The Role of Anaesthesiologists in Medical Device Development',
    excerpt:
      'Anaesthesiologists interact with more medical devices than almost any other specialist. This unique vantage point makes them invaluable co-developers for equipment manufacturers.',
    author: 'Dr. Kranthikar Chiluka',
    date: 'January 2025',
    readTime: '5 min read',
    featured: false,
  },
  {
    id: 3,
    category: 'Digital Health',
    title: 'AI in Critical Care: Promise, Pitfalls, and the Path to Clinical Adoption',
    excerpt:
      'AI clinical decision support tools are proliferating. But how do clinicians actually evaluate them? An insider\'s guide to what matters when AI meets the ICU.',
    author: 'Keycore Clinical Team',
    date: 'December 2024',
    readTime: '8 min read',
    featured: false,
  },
  {
    id: 4,
    category: 'Regulation',
    title: 'Navigating CDSCO: A Practical Guide for Medical Device Companies',
    excerpt:
      "India's Central Drugs Standard Control Organisation has specific requirements that differ significantly from FDA or CE mark processes. Here's what device companies need to know.",
    author: 'Keycore Regulatory Team',
    date: 'November 2024',
    readTime: '7 min read',
    featured: false,
  },
  {
    id: 5,
    category: 'Research',
    title: 'Designing Clinical Trials That Actually Answer the Right Question',
    excerpt:
      "Too many clinical trials are designed by statisticians without clinical input. The result: technically valid studies that don't inform real clinical decisions. Here's how to close that gap.",
    author: 'Dr. Kranthikar Chiluka',
    date: 'October 2024',
    readTime: '6 min read',
    featured: false,
  },
  {
    id: 6,
    category: 'MedTech',
    title: 'Robotics in Surgery: What Clinicians Want Engineers to Know',
    excerpt:
      'Robotic surgical systems have transformed operating theatres — but many fall short of their potential due to human factors issues. Insights from the OR floor.',
    author: 'Keycore Clinical Team',
    date: 'September 2024',
    readTime: '5 min read',
    featured: false,
  },
]

export default function Insights() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = activeCategory === 'All'
    ? ARTICLES
    : ARTICLES.filter(a => a.category === activeCategory)

  const featured = ARTICLES.find(a => a.featured)
  const regular = filtered.filter(a => !a.featured || activeCategory !== 'All')

  return (
    <main className="pt-16">
      {/* ── HERO ── */}
      <section className="bg-gradient-hero section-py">
        <div className="section-container text-center">
          <span className="section-tag text-cyan/80 border-cyan/30 bg-cyan/10">Insights</span>
          <h1 className="font-display font-black text-white text-4xl sm:text-5xl lg:text-6xl mt-4 mb-6 max-w-3xl mx-auto leading-tight">
            Clinical Intelligence, <span className="text-gradient">Shared Openly</span>
          </h1>
          <p className="font-body text-white/70 text-lg max-w-2xl mx-auto leading-relaxed">
            Perspectives from practising clinicians on medicine, technology, and the future of healthcare innovation.
            Written for anyone building or investing in health.
          </p>
        </div>
      </section>

      {/* ── FEATURED ── */}
      {activeCategory === 'All' && featured && (
        <section className="section-py bg-white">
          <div className="section-container">
            <span className="section-tag mb-6 inline-block">Featured</span>
            <div className="card p-8 lg:p-10 grid lg:grid-cols-5 gap-8 items-center">
              <div className="lg:col-span-3">
                <span className={`badge mb-3`}>{featured.category}</span>
                <h2 className="font-display font-black text-slate text-2xl sm:text-3xl mb-3 leading-snug">
                  {featured.title}
                </h2>
                <p className="font-body text-muted leading-relaxed mb-5">{featured.excerpt}</p>
                <div className="flex items-center gap-4 text-xs font-body text-muted">
                  <span className="font-semibold text-slate">{featured.author}</span>
                  <span>·</span>
                  <span>{featured.date}</span>
                  <span>·</span>
                  <span>{featured.readTime}</span>
                </div>
              </div>
              <div className="lg:col-span-2 bg-navy rounded-xl p-6 text-white">
                <div className="text-4xl mb-4">🏥</div>
                <div className="font-display font-bold text-cyan mb-2">Featured Article</div>
                <div className="font-body text-white/60 text-sm mb-4">
                  An in-depth clinical perspective from Keycore's founding team.
                </div>
                <Link to="/contact" className="btn-primary text-sm">
                  Request Full Access →
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── FILTER + GRID ── */}
      <section className="section-py bg-page">
        <div className="section-container">
          {/* Category filter */}
          <div className="flex flex-wrap gap-2 mb-10">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setActiveCategory(c)}
                className={`px-4 py-2 rounded-full text-sm font-body font-medium transition-colors ${
                  activeCategory === c
                    ? 'bg-teal text-white'
                    : 'bg-white text-muted border border-white hover:border-teal/30 hover:text-teal'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Article grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(activeCategory === 'All' ? ARTICLES.slice(1) : filtered).map(({ id, category, title, excerpt, author, date, readTime }) => (
              <article key={id} className="card card-hover-teal p-6 flex flex-col">
                <span className="badge mb-3 w-fit">{category}</span>
                <h3 className="font-display font-bold text-slate text-lg mb-3 leading-snug flex-1">
                  {title}
                </h3>
                <p className="font-body text-muted text-sm leading-relaxed mb-4 line-clamp-3">{excerpt}</p>
                <div className="flex items-center gap-3 text-xs font-body text-muted mt-auto pt-3 border-t border-slate/10">
                  <span className="font-semibold text-slate truncate">{author}</span>
                  <span>·</span>
                  <span className="flex-shrink-0">{readTime}</span>
                </div>
              </article>
            ))}
          </div>

          {/* Coming soon note */}
          <div className="text-center mt-12">
            <div className="inline-flex items-center gap-2 bg-teal/10 text-teal text-sm font-body px-5 py-2.5 rounded-full">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              New articles published monthly — subscribe for updates
            </div>
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER ── */}
      <section className="section-py bg-navy">
        <div className="section-container max-w-2xl text-center">
          <span className="section-tag text-cyan/80 border-cyan/30 bg-cyan/10 mb-4 inline-block">Newsletter</span>
          <h2 className="font-display font-black text-white text-3xl sm:text-4xl mb-4">
            Stay ahead in healthcare innovation
          </h2>
          <p className="font-body text-white/60 mb-8">
            Monthly insights from Keycore's clinical team — no fluff, no spam.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 bg-white/10 border border-white/20 text-white placeholder-white/40 px-4 py-3 rounded-lg font-body text-sm focus:outline-none focus:border-cyan"
            />
            <button type="submit" className="btn-primary text-sm flex-shrink-0">
              Subscribe →
            </button>
          </form>
        </div>
      </section>
    </main>
  )
}
