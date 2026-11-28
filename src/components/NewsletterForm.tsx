import { ArrowRight } from 'lucide-react'
import { useState, type FormEvent } from 'react'

import { postJson } from '../lib/api'
import { validateSubscribe } from '../shared/validation'
import { Button } from './Button'

export function NewsletterForm({ id = 'newsletter' }: { id?: string }) {
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string>()
  const [done, setDone] = useState(false)
  const [busy, setBusy] = useState(false)

  async function submit(e: FormEvent) {
    e.preventDefault()
    const errors = validateSubscribe({ email })
    if (errors.email) return setError(errors.email)
    setBusy(true)
    const res = await postJson('/api/subscribe', { email })
    setBusy(false)
    if (!res.ok) return setError(res.fieldErrors?.email ?? res.error)
    setError(undefined)
    setDone(true)
  }

  if (done)
    return (
      <p role="status" className="flex h-12 items-center text-[16px]">
        You are on the list. First ride reports land next month.
      </p>
    )

  return (
    <form onSubmit={submit} noValidate className="w-full max-w-md">
      <label htmlFor={id} className="mb-2 block text-[15px] text-white/75">
        Launches, events and owner news, once a month.
      </label>
      <div className="flex gap-2">
        <input
          id={id}
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className="h-12 min-w-0 flex-1 rounded-full border border-white/25 bg-white/8 px-5 text-white placeholder:text-white/50 focus:border-white focus:outline-none aria-[invalid=true]:border-[#ff8a90]"
        />
        <Button type="submit" variant="white" loading={busy} iconRight={<ArrowRight className="size-4" />} className="on-dark">
          Subscribe
        </Button>
      </div>
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-[#ff9aa0]">
          {error}
        </p>
      )}
    </form>
  )
}
