import { useState  } from 'react'
import type {FormEvent} from 'react';
import { X } from 'lucide-react'
import type { ListingItem } from '@/data/listings/types'

interface AuthModalProps {
  open: boolean
  loading?: boolean
  pendingListing: ListingItem | null
  onClose: () => void
  onSuccessAuth: () => void
}

function AirbnbLogo() {
  return (
    <svg
      viewBox="0 0 32 32"
      className="h-8 w-8 fill-[#FF385C]"
      aria-hidden="true"
    >
      <path d="M16 1.7c-1.5 0-2.9.8-3.8 2.4L3.1 19.8c-1.5 2.7-1.4 5.7.2 8 1.4 2 3.6 3.1 5.9 3.1 2 0 3.9-.8 5.3-2.3l1.5-1.6 1.5 1.6c1.4 1.5 3.3 2.3 5.3 2.3 2.3 0 4.5-1.1 5.9-3.1 1.6-2.3 1.7-5.3.2-8L19.8 4.1C18.9 2.5 17.5 1.7 16 1.7zm0 4.2 7.5 13.3c.7 1.3.7 2.8 0 4-.6.9-1.6 1.5-2.7 1.5-1.1 0-2.1-.5-2.9-1.4L16 20.9l-1.9 2.2c-.8.9-1.8 1.4-2.9 1.4-1.1 0-2.1-.6-2.7-1.5-.7-1.2-.7-2.7 0-4L16 5.9zm0 11.4-2.3 2.6c-.4.4-.5 1-.2 1.5.3.4.8.7 1.3.7h2.4c.5 0 1-.3 1.3-.7.3-.5.2-1.1-.2-1.5L16 17.3z" />
    </svg>
  )
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.5-1.14 2.77-2.4 3.62v3.01h3.88c2.27-2.09 3.54-5.17 3.54-8.87z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.94-2.91l-3.88-3.01c-1.08.72-2.45 1.16-4.06 1.16-3.12 0-5.77-2.11-6.72-4.96H1.27v3.1C3.25 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.28c-.24-.72-.38-1.49-.38-2.28s.14-1.56.38-2.28V6.62H1.27A11.97 11.97 0 0 0 0 12c0 1.93.46 3.75 1.27 5.38l4.01-3.1z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.94 1.19 15.23 0 12 0 7.31 0 3.25 2.7 1.27 6.62l4.01 3.1c.95-2.85 3.6-4.97 6.72-4.97z"
      />
    </svg>
  )
}

function AppleIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5 fill-[#111827]"
      aria-hidden="true"
    >
      <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
    </svg>
  )
}

function AuthModalSkeleton() {
  return (
    <div className="animate-pulse space-y-5">
      <div className="flex flex-col items-center">
        <div className="h-8 w-8 rounded-full bg-neutral-200" />
        <div className="mt-3 h-7 w-44 rounded-lg bg-neutral-200" />
      </div>

      <div className="space-y-3.5">
        <div className="h-12 w-full rounded-xl bg-neutral-200" />
        <div className="h-12 w-full rounded-lg bg-neutral-200" />
      </div>

      <div className="my-5 flex items-center gap-3">
        <div className="h-px flex-1 bg-neutral-200" />
        <div className="h-3 w-5 rounded bg-neutral-200" />
        <div className="h-px flex-1 bg-neutral-200" />
      </div>

      <div className="flex items-center justify-center gap-4">
        <div className="h-12 w-24 rounded-lg bg-neutral-200" />
        <div className="h-12 w-24 rounded-lg bg-neutral-200" />
      </div>
    </div>
  )
}

export function AuthModal({
  open,
  loading = false,
  pendingListing,
  onClose,
  onSuccessAuth,
}: AuthModalProps) {
  const [contact, setContact] = useState('')

  if (!open) return null

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!contact.trim()) return
    setContact('')
    onSuccessAuth()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[460px] rounded-2xl bg-white px-7 py-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="-ml-2 flex h-8 w-8 items-center justify-center rounded-full text-neutral-800 transition hover:bg-neutral-100"
          >
            <X className="h-4 w-4" strokeWidth={2.2} />
          </button>
        </div>

        {loading ? (
          <div className="mt-2">
            <AuthModalSkeleton />
          </div>
        ) : (
          <>
            <div className="mt-2 flex flex-col items-center">
              <AirbnbLogo />
              <h2
                id="auth-modal-title"
                className="mt-3 text-[22px] font-semibold tracking-tight text-neutral-900"
              >
                Log in or sign up
              </h2>
              {pendingListing && (
                <p className="mt-1 line-clamp-1 text-xs text-neutral-500">
                  Save {pendingListing.title}
                </p>
              )}
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
              <input
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="Phone number or email"
                className="h-12 w-full rounded-xl border border-neutral-400 px-3.5 text-[15px] text-neutral-900 placeholder:text-neutral-500 focus:border-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900"
              />

              <button
                type="submit"
                className="h-12 w-full rounded-lg bg-gradient-to-r from-[#E61E4D] via-[#E31C5F] to-[#D70466] text-[15px] font-semibold text-white transition hover:brightness-95 active:scale-[0.99]"
              >
                Continue
              </button>
            </form>

            <div className="my-5 flex items-center gap-3">
              <div className="h-px flex-1 bg-neutral-200" />
              <span className="text-xs text-neutral-500">or</span>
              <div className="h-px flex-1 bg-neutral-200" />
            </div>

            <div className="flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={onSuccessAuth}
                aria-label="Continue with Google"
                className="flex h-12 w-24 items-center justify-center rounded-lg border border-neutral-300 bg-white transition hover:border-neutral-900 hover:bg-neutral-50"
              >
                <GoogleIcon />
              </button>
              <button
                type="button"
                onClick={onSuccessAuth}
                aria-label="Continue with Apple"
                className="flex h-12 w-24 items-center justify-center rounded-lg border border-neutral-300 bg-white transition hover:border-neutral-900 hover:bg-neutral-50"
              >
                <AppleIcon />
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
