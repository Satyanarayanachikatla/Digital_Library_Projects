import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ResourceCard from '../components/ResourceCard'
import ResourceModal from '../components/ResourceModal'
import resources from '../data/resources.json'

const categories = ['All', 'Textbook', 'Reference', 'Notes', 'Quiz']

function Resources() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [selected, setSelected] = useState(null)

  const filtered = useMemo(() => {
    return resources.filter((res) => {
      const matchesCategory = category === 'All' || res.category === category
      const q = query.toLowerCase()
      const matchesSearch =
        res.title.toLowerCase().includes(q) || res.description.toLowerCase().includes(q)
      return matchesCategory && matchesSearch
    })
  }, [category, query])

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <div className="rounded-3xl border border-slate-100 bg-white/80 p-6 shadow-sm backdrop-blur">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Library catalog
            </p>
            <h2 className="text-2xl font-semibold text-slate-900">Browse every resource</h2>
          </div>
          <div className="text-sm text-slate-500">{filtered.length} items match your filters</div>
        </div>

        <div className="mt-6 flex flex-col gap-3 md:flex-row md:items-center">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                  cat === category
                    ? 'border-indigo-200 bg-indigo-50 text-indigo-700'
                    : 'border-slate-200 text-slate-500 hover:border-slate-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative ml-auto w-full md:max-w-xs">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
              🔍
            </span>
            <input
              type="search"
              className="w-full rounded-full border border-slate-200 bg-white py-2 pl-9 pr-4 text-sm text-slate-700 focus:border-indigo-300 focus:outline-none"
              placeholder="Search by title or topic"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
        </div>
      </div>

      {filtered.length ? (
        <motion.div layout className="mt-8 grid gap-6 md:grid-cols-2">
          <AnimatePresence>
            {filtered.map((resource) => (
              <ResourceCard key={resource.id} resource={resource} onRead={setSelected} />
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="mt-8 rounded-3xl border border-dashed border-slate-200 bg-white/70 p-10 text-center text-slate-500">
          Nothing matches that search yet. Try another keyword or reset filters.
        </div>
      )}

      <ResourceModal resource={selected} onClose={() => setSelected(null)} />
    </section>
  )
}

export default Resources

