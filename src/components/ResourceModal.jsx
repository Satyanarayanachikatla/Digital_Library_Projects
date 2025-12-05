import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

function ResourceModal({ resource, onClose }) {
  useEffect(() => {
    if (!resource) return
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [resource, onClose])

  return (
    <AnimatePresence>
      {resource && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose()
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            className="relative max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
          >
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">{resource.category}</p>
                <h2 className="text-xl font-semibold text-slate-900">{resource.title}</h2>
              </div>
              <button
                type="button"
                className="rounded-full border border-slate-200 p-2 text-slate-500 hover:text-slate-700"
                onClick={onClose}
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 overflow-y-auto px-6 py-6">
              {resource.content?.map((paragraph, idx) => (
                <p key={idx} className="text-sm leading-relaxed text-slate-700">
                  {paragraph}
                </p>
              ))}
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs uppercase tracking-wider text-slate-400">Need the pdf?</p>
                <a
                  href={resource.download}
                  download
                  className="mt-2 inline-flex items-center rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
                  onClick={onClose}
                >
                  Download resource
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default ResourceModal

