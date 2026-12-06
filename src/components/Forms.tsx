import { useId, useRef, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Star, AlertCircle } from 'lucide-react'
import { cartModels, franchise, legal, locations, menu } from '../data/content'
import { activeSorted, submitForm, validators, type FormType } from '../lib'
import { Spinner } from './Ui'

type Field = {
  name: string
  label: string
  type?: 'text' | 'tel' | 'email' | 'select' | 'textarea' | 'radio' | 'checkbox' | 'rating'
  required?: boolean
  options?: string[]
  half?: boolean
  autoComplete?: string
  check?: keyof typeof validators
}

const states = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh',
  'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha',
  'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu', 'Delhi', 'Jammu and Kashmir',
  'Ladakh', 'Lakshadweep', 'Puducherry',
]

const cartOptions = [...activeSorted(cartModels).map((c) => `${c.number} – ${c.name}`), 'Not sure yet']
const locationOptions = [...activeSorted(locations).map((l) => `${l.name}, ${l.city}`), 'Other / not listed']

export const formConfigs: Record<FormType, { title: string; submit: string; fields: Field[] }> = {
  franchise: {
    title: 'Franchise enquiry',
    submit: 'Send franchise enquiry',
    fields: [
      { name: 'fullName', label: 'Full name', required: true, half: true, autoComplete: 'name' },
      { name: 'mobile', label: 'Mobile number', type: 'tel', required: true, half: true, check: 'mobile', autoComplete: 'tel' },
      { name: 'whatsapp', label: 'WhatsApp number', type: 'tel', half: true, check: 'mobile' },
      { name: 'email', label: 'Email address', type: 'email', required: true, half: true, check: 'email', autoComplete: 'email' },
      { name: 'state', label: 'State', type: 'select', options: states, required: true, half: true },
      { name: 'city', label: 'City', required: true, half: true, autoComplete: 'address-level2' },
      { name: 'pin', label: 'PIN code', half: true, check: 'pin', autoComplete: 'postal-code' },
      { name: 'cartModel', label: 'Preferred cart model', type: 'select', options: cartOptions, half: true },
      { name: 'budget', label: 'Investment budget', type: 'select', options: franchise.budgetOptions, half: true },
      { name: 'timeline', label: 'Expected starting timeline', type: 'select', options: franchise.timelineOptions, half: true },
      { name: 'preferredLocation', label: 'Preferred business location', half: true },
      { name: 'hasLocation', label: 'Do you have a commercial location?', type: 'radio', options: ['Yes', 'No'], half: true },
      { name: 'experience', label: 'Previous business experience', type: 'textarea' },
      { name: 'message', label: 'Additional message', type: 'textarea' },
      { name: 'consent', label: 'I agree to the Privacy Policy and to ISCON PANIPURI contacting me by phone, WhatsApp or email about my enquiry.', type: 'checkbox', required: true },
    ],
  },
  general: {
    title: 'General business enquiry',
    submit: 'Send enquiry',
    fields: [
      { name: 'name', label: 'Name', required: true, half: true, autoComplete: 'name' },
      { name: 'mobile', label: 'Mobile number', type: 'tel', required: true, half: true, check: 'mobile', autoComplete: 'tel' },
      { name: 'email', label: 'Email', type: 'email', required: true, half: true, check: 'email', autoComplete: 'email' },
      { name: 'enquiryType', label: 'Enquiry type', type: 'select', required: true, half: true, options: ['Franchise', 'Cart models', 'Events and catering', 'Supplier or vendor', 'Media', 'Other'] },
      { name: 'message', label: 'Message', type: 'textarea', required: true },
    ],
  },
  location: {
    title: 'Location / commercial partnership',
    submit: 'Send location details',
    fields: [
      { name: 'name', label: 'Name', required: true, half: true, autoComplete: 'name' },
      { name: 'mobile', label: 'Mobile number', type: 'tel', required: true, half: true, check: 'mobile', autoComplete: 'tel' },
      { name: 'email', label: 'Email', type: 'email', required: true, half: true, check: 'email', autoComplete: 'email' },
      { name: 'state', label: 'State', type: 'select', options: states, required: true, half: true },
      { name: 'city', label: 'City', required: true, half: true },
      { name: 'propertyType', label: 'Property type', type: 'select', half: true, required: true, options: ['Mall / shopping centre', 'Office or IT park', 'College or school campus', 'Residential society', 'Shop frontage', 'Open plot', 'Event venue', 'Other'] },
      { name: 'address', label: 'Location address', type: 'textarea', required: true },
      { name: 'space', label: 'Available space (e.g. 10 × 8 ft)', half: true },
      { name: 'message', label: 'Message', type: 'textarea' },
    ],
  },
  feedback: {
    title: 'Share your feedback',
    submit: 'Send feedback',
    fields: [
      { name: 'customerName', label: 'Your name', required: true, half: true, autoComplete: 'name' },
      { name: 'mobile', label: 'Mobile number (optional)', type: 'tel', half: true, check: 'mobile', autoComplete: 'tel' },
      { name: 'location', label: 'Cart location', type: 'select', options: locationOptions, half: true, required: true },
      { name: 'product', label: 'What did you have?', type: 'select', options: activeSorted(menu).map((m) => m.name), half: true },
      { name: 'rating', label: 'Your rating', type: 'rating', required: true },
      { name: 'review', label: 'Your feedback', type: 'textarea', required: true },
      { name: 'publishConsent', label: 'ISCON PANIPURI may publish my first name and review on its website and social media.', type: 'checkbox' },
    ],
  },
}

function validate(fields: Field[], data: Record<string, string>) {
  const errors: Record<string, string> = {}
  for (const f of fields) {
    const v = (data[f.name] ?? '').trim()
    if (f.required && (!v || (f.type === 'checkbox' && v !== 'Yes'))) errors[f.name] = f.type === 'checkbox' ? 'Please tick this box to continue.' : `Please enter ${f.label.toLowerCase().replace(' (optional)', '')}.`
    else if (v && f.check && !validators[f.check](v))
      errors[f.name] = { mobile: 'Enter a valid 10-digit Indian mobile number.', email: 'Enter a valid email address.', pin: 'Enter a valid 6-digit PIN code.' }[f.check]
  }
  return errors
}

const newRequestId = () => (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random())

export function EnquiryForm({ type }: { type: FormType }) {
  const cfg = formConfigs[type]
  const [data, setData] = useState<Record<string, string>>({})
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [result, setResult] = useState('')
  const startedAt = useRef(Date.now())
  const requestId = useRef(newRequestId())
  const formRef = useRef<HTMLFormElement>(null)
  const uid = useId()

  const set = (name: string, value: string) => {
    setData((d) => ({ ...d, [name]: value }))
    if (errors[name]) setErrors((e) => ({ ...e, [name]: '' }))
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (status === 'sending') return
    const errs = validate(cfg.fields, data)
    setErrors(errs)
    const first = Object.keys(errs).find((k) => errs[k])
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    const honeypot = (e.currentTarget.elements.namedItem('website') as HTMLInputElement).value
    setStatus('sending')
    const res = await submitForm(type, {
      ...Object.fromEntries(Object.entries(data).map(([k, v]) => [k, v.trim()])),
      website: honeypot,
      elapsedMs: String(Date.now() - startedAt.current),
      requestId: requestId.current,
    })
    if (res.ok) {
      setStatus('done')
      setResult(res.id)
    } else {
      setStatus('error')
      setResult(res.error)
    }
  }

  const reset = () => {
    setData({})
    setStatus('idle')
    requestId.current = newRequestId()
    startedAt.current = Date.now()
  }

  if (status === 'done')
    return (
      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="rounded-3xl bg-forest p-8 text-center text-ivory sm:p-12" role="status">
        <CheckCircle2 className="mx-auto h-14 w-14 text-mint" aria-hidden="true" />
        <p className="mt-5 font-display text-2xl font-bold">Thank you for connecting with ISCON PANIPURI. Our team will contact you soon.</p>
        <p className="mt-3 text-ivory/70">
          Your reference number is <strong className="text-ivory">{result}</strong>
        </p>
        <button type="button" onClick={reset} className="btn-ghost mt-8 text-ivory">
          Send another
        </button>
      </motion.div>
    )

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-x-5 gap-y-5 sm:grid-cols-2" aria-label={cfg.title}>
      {/* honeypot: hidden from people, filled by bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {cfg.fields.map((f) => {
        const id = `${uid}-${f.name}`
        const err = errors[f.name]
        const common = {
          id,
          name: f.name,
          'aria-invalid': err ? true : undefined,
          'aria-describedby': err ? `${id}-err` : undefined,
        }
        const label = (
          <>
            {f.label}
            {f.required && f.type !== 'checkbox' && (
              <span className="text-red-700" aria-hidden="true">
                {' '}*
              </span>
            )}
          </>
        )
        let control
        if (f.type === 'checkbox')
          control = (
            <label htmlFor={id} className="flex cursor-pointer gap-3 text-sm text-charcoal/80">
              <input {...common} type="checkbox" required={f.required} checked={data[f.name] === 'Yes'} onChange={(e) => set(f.name, e.target.checked ? 'Yes' : 'No')} className="mt-0.5 h-5 w-5 shrink-0 accent-forest" />
              <span>
                {f.label}
                {f.name === 'consent' && (
                  <>
                    {' '}
                    <a href={legal.privacyUrl} target="_blank" className="font-semibold text-forest underline">
                      Read the Privacy Policy
                    </a>
                    .
                  </>
                )}
              </span>
            </label>
          )
        else if (f.type === 'radio' || f.type === 'rating')
          control = (
            <fieldset aria-describedby={common['aria-describedby']}>
              <legend className="label">{label}</legend>
              <div className="mt-2 flex gap-2">
                {(f.type === 'rating' ? ['1', '2', '3', '4', '5'] : f.options!).map((o) => {
                  const on = f.type === 'rating' ? Number(data[f.name] || 0) >= Number(o) : data[f.name] === o
                  return (
                    <label key={o} className={`cursor-pointer ${f.type === 'rating' ? '' : `rounded-xl border px-5 py-3 font-medium transition ${on ? 'border-forest bg-forest text-ivory' : 'border-charcoal/20 bg-white'}`}`}>
                      <input type="radio" name={f.name} value={o} checked={data[f.name] === o} onChange={() => set(f.name, o)} className="peer sr-only" />
                      {f.type === 'rating' ? (
                        <span className="block rounded-lg p-1 peer-focus-visible:outline-3 peer-focus-visible:outline-saffron">
                          <Star className={`h-9 w-9 ${on ? 'fill-saffron text-saffron' : 'text-charcoal/30'}`} aria-hidden="true" />
                          <span className="sr-only">{o} star{o === '1' ? '' : 's'}</span>
                        </span>
                      ) : (
                        o
                      )}
                    </label>
                  )
                })}
              </div>
            </fieldset>
          )
        else
          control = (
            <>
              <label htmlFor={id} className="label">
                {label}
              </label>
              {f.type === 'select' ? (
                <select {...common} required={f.required} value={data[f.name] ?? ''} onChange={(e) => set(f.name, e.target.value)} className="field">
                  <option value="">Select…</option>
                  {f.options!.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              ) : f.type === 'textarea' ? (
                <textarea {...common} rows={4} maxLength={2000} required={f.required} value={data[f.name] ?? ''} onChange={(e) => set(f.name, e.target.value)} className="field resize-y" />
              ) : (
                <input {...common} type={f.type ?? 'text'} inputMode={f.type === 'tel' ? 'tel' : undefined} maxLength={f.type === 'tel' ? 16 : 200} autoComplete={f.autoComplete} required={f.required} value={data[f.name] ?? ''} onChange={(e) => set(f.name, e.target.value)} className="field" />
              )}
            </>
          )

        return (
          <div key={f.name} className={f.half ? '' : 'sm:col-span-2'}>
            {control}
            {err && (
              <p id={`${id}-err`} className="mt-1.5 flex items-center gap-1.5 text-sm text-red-700">
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" /> {err}
              </p>
            )}
          </div>
        )
      })}

      <div className="sm:col-span-2">
        <AnimatePresence>
          {status === 'error' && (
            <motion.p initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} role="alert" className="mb-4 rounded-xl bg-red-50 p-4 text-sm text-red-800">
              {result}
            </motion.p>
          )}
        </AnimatePresence>
        <p className="mb-4 text-sm text-charcoal/60">
          Fields marked <span className="text-red-700">*</span> are required.
        </p>
        <button type="submit" className="btn-dark w-full sm:w-auto" disabled={status === 'sending'}>
          {status === 'sending' ? (
            <>
              <Spinner /> Sending…
            </>
          ) : (
            cfg.submit
          )}
        </button>
      </div>
    </form>
  )
}
