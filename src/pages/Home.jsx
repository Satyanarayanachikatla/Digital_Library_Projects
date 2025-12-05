import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import resources from '../data/resources.json'

const stats = [
  { label: 'Resources', value: resources.length },
  { label: 'Study groups', value: 18 },
  { label: 'Downloads', value: '3.4k+' },
]

const highlights = [
  { title: 'Structured pathways', desc: 'Curated tracks for STEM, Humanities, and Design.' },
  { title: 'Real discussions', desc: 'Peer support that lives right next to the resources.' },
  { title: 'Always available', desc: 'Everything is cached locally—no Wi-Fi panic.' },
]

function Home() {
  const featured = resources.slice(0, 3)

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <span className="inline-flex items-center rounded-full bg-indigo-50 px-4 py-1 text-xs font-semibold text-indigo-700">
            Built for Students • React + Tailwind
          </span>
          <h1 className="font-display text-4xl font-semibold text-slate-900 md:text-5xl">
            Your Digital Library, curated for deep and distraction-free study.
          </h1>
          <p className="text-lg text-slate-600">
            Browse textbooks, notes, quizzes, and reference sheets, then stay in the flow with discussion threads that live right inside the app.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/resources"
              className="inline-flex items-center rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-xl shadow-indigo-300/60"
            >
              Explore resources
            </Link>
            <Link
              to="/study-groups"
              className="inline-flex items-center rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-700"
            >
              Join study groups
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-slate-100 bg-white p-4 text-center shadow-sm">
                <p className="text-2xl font-semibold text-slate-900">{stat.value}</p>
                <p className="text-xs uppercase tracking-wider text-slate-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-3xl border border-slate-100 bg-white/80 p-6 shadow-xl shadow-slate-200/70 backdrop-blur"
        >
          <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">
            Featured now
          </p>
          <div className="mt-4 space-y-4">
            {featured.map((item) => (
              <div key={item.id} className="rounded-2xl border border-slate-100 bg-slate-50/60 p-4">
                <p className="text-xs font-semibold text-indigo-600">{item.category}</p>
                <p className="mt-1 font-medium text-slate-900">{item.title}</p>
                <p className="mt-1 text-xs text-slate-500">{item.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 text-xs text-slate-500">
            Download-ready PDFs live in <code className="rounded bg-slate-900/10 px-1">/public/resources</code>
          </div>
        </motion.div>
      </div>

      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {highlights.map((item) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm"
          >
            <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
            <p className="mt-3 text-sm text-slate-600">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Home

