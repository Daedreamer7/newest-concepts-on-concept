'use client'
import { useState, type FormEvent, type ReactNode } from 'react'
import { buildEmailDraft } from '@/lib/email-draft'

export function EmailDraftForm({ children, subject, className }: { children: ReactNode; subject: string; className: string }) {
  const [draft, setDraft] = useState('')
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState(false)
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const result = buildEmailDraft(new FormData(event.currentTarget).entries(), subject)
    setDraft(result.body)
    setCopied(false)
    setCopyError(false)
    window.location.href = result.url
  }
  return <form className={className} onSubmit={submit} method="POST" action="mailto:hello@conceptsonconcepts.net" encType="text/plain">
    {children}
    {draft && <div className="mt-6 space-y-3 rounded-xl border border-black/20 p-4">
      <p role="status" className="text-sm">Your draft is ready. Send it from your email app to complete your request. Nothing has been submitted through this website.</p>
      <label className="block text-sm font-bold">Email draft
        <textarea readOnly value={draft} rows={7} className="mt-2 w-full rounded border border-black/20 p-3 font-normal" />
      </label>
      <p className="text-sm">If your email app did not open, send this draft to <a className="underline" href="mailto:hello@conceptsonconcepts.net">hello@conceptsonconcepts.net</a>.</p>
      <button type="button" className="rounded border border-black/30 px-4 py-2" onClick={async () => {
        try { await navigator.clipboard.writeText(draft); setCopied(true); setCopyError(false) }
        catch { setCopyError(true) }
      }}>Copy draft</button>
      <p role="status" className="text-sm">{copied ? 'Draft copied.' : copyError ? 'Select the draft above and copy it manually.' : ''}</p>
    </div>}
  </form>
}
