import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'

const STORAGE_KEY = 'dl-study-groups'
const createId = () =>
  (typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`)

const seedThreads = [
  {
    id: 'thread-1',
    author: 'Anika P.',
    message: 'Anyone revising calculus limits this weekend? Share your favorite intuition videos.',
    likes: 4,
    replies: [
      { id: 'reply-1', author: 'Leo', message: '3Blue1Brown series + our Calculus Foundations PDF together = magic.' },
    ],
    createdAt: new Date().toISOString(),
  },
  {
    id: 'thread-2',
    author: 'Miguel',
    message: 'Organic chemistry quiz pack is intense. Let’s time each other for 20 mins sprint?',
    likes: 2,
    replies: [],
    createdAt: new Date().toISOString(),
  },
]

function StudyGroups() {
  const [threads, setThreads] = useState(() => {
    if (typeof window === 'undefined') return seedThreads
    try {
      const cached = window.localStorage.getItem(STORAGE_KEY)
      return cached ? JSON.parse(cached) : seedThreads
    } catch {
      return seedThreads
    }
  })

  const [form, setForm] = useState({ author: '', message: '' })
  const [replyDrafts, setReplyDrafts] = useState({})

  useEffect(() => {
    if (typeof window === 'undefined') return
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(threads))
  }, [threads])

  const sortedThreads = useMemo(
    () =>
      [...threads].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      ),
    [threads],
  )

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!form.message.trim()) return
    setThreads((prev) => [
      {
        id: createId(),
        author: form.author.trim() || 'Anonymous',
        message: form.message.trim(),
        likes: 0,
        replies: [],
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ])
    setForm({ author: '', message: '' })
  }

  const handleReply = (threadId) => {
    const reply = replyDrafts[threadId]
    if (!reply || !reply.message.trim()) return

    setThreads((prev) =>
      prev.map((thread) =>
        thread.id === threadId
          ? {
              ...thread,
              replies: [
                ...thread.replies,
                {
                  id: createId(),
                  author: reply.author.trim() || 'Peer',
                  message: reply.message.trim(),
                },
              ],
            }
          : thread,
      ),
    )
    setReplyDrafts((drafts) => ({ ...drafts, [threadId]: { author: '', message: '' } }))
  }

  const handleLike = (threadId) => {
    setThreads((prev) =>
      prev.map((thread) =>
        thread.id === threadId ? { ...thread, likes: thread.likes + 1 } : thread,
      ),
    )
  }

  return (
    <section className="mx-auto max-w-5xl px-4 py-12">
      <div className="rounded-3xl border border-slate-100 bg-white/80 p-6 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Study groups
        </p>
        <h2 className="text-2xl font-semibold text-slate-900">Post, reply, encourage</h2>
        <p className="mt-2 text-sm text-slate-500">
          Everything lives in localStorage so your session persists offline.
        </p>

        <form className="mt-6 space-y-3" onSubmit={handleSubmit}>
          <div className="flex gap-3">
            <input
              type="text"
              className="w-48 flex-1 rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-700"
              placeholder="Your name"
              value={form.author}
              onChange={(event) => setForm({ ...form, author: event.target.value })}
            />
          </div>
          <textarea
            className="min-h-[120px] w-full rounded-3xl border border-slate-200 px-4 py-3 text-sm text-slate-700"
            placeholder="Drop a question or update..."
            value={form.message}
            onChange={(event) => setForm({ ...form, message: event.target.value })}
          />
          <div className="flex items-center justify-between">
            <p className="text-xs text-slate-400">Tips: Share context + ask one concrete thing.</p>
            <button
              type="submit"
              className="rounded-full bg-indigo-600 px-6 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-200"
            >
              Post update
            </button>
          </div>
        </form>
      </div>

      <div className="mt-10 space-y-4">
        {sortedThreads.map((thread) => (
          <motion.article
            key={thread.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-900">{thread.author}</p>
                <p className="text-xs text-slate-400">
                  {new Date(thread.createdAt).toLocaleString()}
                </p>
              </div>
              <button
                type="button"
                className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600"
                onClick={() => handleLike(thread.id)}
              >
                ❤️ {thread.likes}
              </button>
            </div>
            <p className="mt-4 text-sm text-slate-700">{thread.message}</p>

            <div className="mt-4 space-y-3 rounded-2xl bg-slate-50 p-4">
              {thread.replies.length > 0 ? (
                thread.replies.map((reply) => (
                  <div key={reply.id} className="rounded-2xl bg-white p-3 text-sm text-slate-700">
                    <p className="font-semibold text-slate-900">{reply.author}</p>
                    <p className="text-slate-600">{reply.message}</p>
                  </div>
                ))
              ) : (
                <p className="text-xs text-slate-400">No replies yet—start the convo!</p>
              )}

              <div className="space-y-2">
                <input
                  type="text"
                  className="w-full rounded-2xl border border-slate-200 px-3 py-2 text-xs text-slate-700"
                  placeholder="Your name"
                  value={replyDrafts[thread.id]?.author || ''}
                  onChange={(event) =>
                    setReplyDrafts((prev) => ({
                      ...prev,
                      [thread.id]: { ...prev[thread.id], author: event.target.value },
                    }))
                  }
                />
                <textarea
                  className="w-full rounded-2xl border border-slate-200 px-3 py-2 text-xs text-slate-700"
                  placeholder="Write a reply"
                  value={replyDrafts[thread.id]?.message || ''}
                  onChange={(event) =>
                    setReplyDrafts((prev) => ({
                      ...prev,
                      [thread.id]: { ...prev[thread.id], message: event.target.value },
                    }))
                  }
                />
                <button
                  type="button"
                  className="w-full rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white"
                  onClick={() => handleReply(thread.id)}
                >
                  Reply
                </button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

export default StudyGroups

