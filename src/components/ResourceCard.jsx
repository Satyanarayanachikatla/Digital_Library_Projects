import { motion } from 'framer-motion'

const categoryColors = {
  Textbook: 'bg-emerald-100 text-emerald-700',
  Reference: 'bg-sky-100 text-sky-700',
  Notes: 'bg-amber-100 text-amber-700',
  Quiz: 'bg-fuchsia-100 text-fuchsia-700',
}

function ResourceCard({ resource, onRead }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col rounded-3xl border border-slate-100 bg-white p-6 shadow-sm shadow-slate-200/40"
    >
      <div className="flex items-center justify-between">
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${categoryColors[resource.category] || 'bg-slate-100 text-slate-700'}`}
        >
          {resource.category}
        </span>
        <span className="text-xs font-medium text-slate-400 uppercase tracking-wide">
          #{resource.id.split('-')[0]}
        </span>
      </div>

      <h3 className="mt-4 text-lg font-semibold text-slate-900">{resource.title}</h3>
      <p className="mt-2 text-sm text-slate-600">{resource.description}</p>

      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href={resource.download}
          download
          className="inline-flex items-center justify-center rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:border-indigo-200 hover:text-indigo-700"
        >
          Download PDF
        </a>
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-300/60"
          onClick={() => onRead(resource)}
        >
          Read Online
        </button>
      </div>
    </motion.div>
  )
}

export default ResourceCard

