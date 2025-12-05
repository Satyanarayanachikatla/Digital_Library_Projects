import { motion } from 'framer-motion'

const pillars = [
  { title: 'Offline friendly', desc: 'Everything is bundled locally, including sample PDFs and cached discussions.' },
  { title: 'Focus on clarity', desc: 'Card layouts, clean typography, and motion cues help you scan quickly.' },
  { title: 'Extend with ease', desc: 'Add APIs or auth later without undoing any current structure.' },
]

function About() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-12">
      <div className="rounded-3xl border border-slate-100 bg-white/80 p-8 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">About</p>
        <h2 className="text-3xl font-semibold text-slate-900">Digital Library for Students</h2>
        <p className="mt-4 text-sm leading-relaxed text-slate-600">
          This single-page React application demonstrates how far you can go without a backend. All resources load from JSON, discussions live in localStorage, and the UI stays responsive with Tailwind CSS and Framer Motion.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {pillars.map((pillar) => (
          <motion.div
            key={pillar.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm"
          >
            <h3 className="text-lg font-semibold text-slate-900">{pillar.title}</h3>
            <p className="mt-3 text-sm text-slate-600">{pillar.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default About

