'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { homeCareSchema, type HomeCareFormData } from '@/lib/homeCareSchema'
import { submitHomeCareRequest } from '@/app/actions/homeCare'

const FIELDS = [
  { name: 'firstName', label: 'First name', type: 'text', autoComplete: 'given-name', required: true },
  { name: 'lastName', label: 'Last name', type: 'text', autoComplete: 'family-name', required: true },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', required: true },
  { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel', required: true },
  { name: 'address', label: 'Property address', type: 'text', autoComplete: 'street-address', required: false },
] as const

export function HomeCareForm() {
  const [submitted, setSubmitted] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<HomeCareFormData>({ resolver: zodResolver(homeCareSchema) })

  async function onSubmit(data: HomeCareFormData) {
    setServerError(null)
    try {
      await submitHomeCareRequest(data)
      setSubmitted(true)
    } catch {
      setServerError('Something went wrong. Please try again.')
    }
  }

  if (submitted) {
    return <p role="status" className="text-lg">Thanks! We’ll be in touch soon to set up your plan.</p>
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
      {FIELDS.map((f) => {
        const error = errors[f.name]
        const id = `home-care-${f.name}`
        return (
          <div key={f.name} className="flex flex-col gap-1">
            <label htmlFor={id} className="text-sm opacity-80">
              {f.label} {!f.required && <span className="opacity-70">(optional)</span>}
            </label>
            <input
              id={id}
              type={f.type}
              autoComplete={f.autoComplete}
              aria-invalid={!!error}
              aria-describedby={error ? `${id}-error` : undefined}
              {...register(f.name)}
              className={`border bg-transparent rounded px-3 py-3 text-sm outline-none transition-colors w-full ${
                error ? 'border-red-500' : 'border-dark-brown/30 focus:border-dark-brown/70'
              }`}
            />
            {error && <p id={`${id}-error`} className="text-xs text-red-600">{error.message}</p>}
          </div>
        )
      })}
      {serverError && <p role="alert" className="text-sm text-red-600">{serverError}</p>}
      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-2 px-9 py-4 rounded-full bg-dark-brown text-stone text-base cursor-pointer border-none transition-opacity hover:opacity-80 disabled:opacity-50"
      >
        {isSubmitting ? 'Sending…' : 'Request my plan'}
      </button>
    </form>
  )
}
