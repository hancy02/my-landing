import { useState } from 'react'
import content from '../content.js'

const STORAGE_KEY = 'bantting-waitlist'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function readEmails() {
  const saved = window.localStorage.getItem(STORAGE_KEY)
  if (saved === null) return []

  const parsed = JSON.parse(saved)
  if (!Array.isArray(parsed) || parsed.some((email) => typeof email !== 'string')) {
    throw new TypeError('Stored waitlist data must be an array of email addresses')
  }

  return parsed
}

function uniqueEmails(emails) {
  const unique = new Map()

  emails.forEach((email) => {
    const normalizedEmail = email.trim().toLowerCase()
    if (normalizedEmail && !unique.has(normalizedEmail)) {
      unique.set(normalizedEmail, email.trim())
    }
  })

  return [...unique.values()]
}

function Waitlist() {
  const [email, setEmail] = useState('')
  const copy = content.waitlist
  const [registration, setRegistration] = useState(() => {
    try {
      return {
        count: uniqueEmails(readEmails()).length,
        status: { text: '', type: '' },
      }
    } catch {
      return {
        count: 0,
        status: { text: copy.storageError, type: 'error' },
      }
    }
  })
  const { count, status } = registration

  function handleSubmit(event) {
    event.preventDefault()
    const normalizedEmail = email.trim()

    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      setRegistration((current) => ({
        ...current,
        status: { text: copy.error, type: 'error' },
      }))
      return
    }

    try {
      const emails = uniqueEmails(readEmails())
      const isDuplicate = emails.some(
        (savedEmail) => savedEmail.toLowerCase() === normalizedEmail.toLowerCase(),
      )

      if (isDuplicate) {
        setRegistration({
          count: emails.length,
          status: { text: copy.duplicate, type: 'error' },
        })
        return
      }

      const updatedEmails = [...emails, normalizedEmail]
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedEmails))
      setRegistration({
        count: updatedEmails.length,
        status: { text: copy.done, type: 'success' },
      })
      setEmail('')
    } catch {
      setRegistration((current) => ({
        ...current,
        status: { text: copy.storageError, type: 'error' },
      }))
    }
  }

  return (
    <section className="content-section waitlist-section" id={copy.id}>
      <div className="content-container">
        <div className="waitlist-card">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2>{copy.title}</h2>
          <p className="waitlist-description">{copy.description}</p>
          <form className="waitlist-form" onSubmit={handleSubmit} noValidate>
            <label htmlFor="waitlist-email">{copy.emailLabel}</label>
            <div className="waitlist-controls">
              <input
                autoComplete="email"
                id="waitlist-email"
                name="email"
                onChange={(event) => setEmail(event.target.value)}
                placeholder={copy.placeholder}
                type="email"
                value={email}
              />
              <button className="button button-primary" type="submit">
                {copy.submit}
              </button>
            </div>
          </form>
          <p
            className={`waitlist-status ${status.type}`}
            role={status.type === 'error' ? 'alert' : 'status'}
            aria-live={status.type === 'error' ? 'assertive' : 'polite'}
          >
            {status.text}
          </p>
          <p className="waitlist-count">{copy.count.replace('{count}', count)}</p>
        </div>
      </div>
    </section>
  )
}

export default Waitlist
