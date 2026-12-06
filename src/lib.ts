import { WHATSAPP_NUMBER } from './data/content'

export const waLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

export const activeSorted = <T extends { order: number; active?: boolean }>(list: T[]) =>
  list.filter((x) => x.active !== false).sort((a, b) => a.order - b.order)

export const scrollToId = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

export type FormType = 'franchise' | 'general' | 'location' | 'feedback'

export type SubmitResult = { ok: true; id: string } | { ok: false; error: string }

const ENDPOINT = import.meta.env.VITE_SHEETS_ENDPOINT as string | undefined

/**
 * Sends a form to the Google Apps Script Web App.
 * text/plain avoids a CORS preflight, which Apps Script cannot answer.
 */
export async function submitForm(type: FormType, data: Record<string, string>): Promise<SubmitResult> {
  if (!ENDPOINT) return { ok: false, error: 'The form is not connected yet. Please message us on WhatsApp instead.' }
  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ formType: type, ...data }),
    })
    const json = await res.json()
    return json.ok ? { ok: true, id: json.id } : { ok: false, error: json.error || 'Submission failed.' }
  } catch {
    return { ok: false, error: 'Could not reach the server. Check your connection and try again.' }
  }
}

/** Shared client-side validators; the Apps Script repeats these server-side. */
export const validators = {
  mobile: (v: string) => /^(\+?91[\s-]?)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g, '')),
  email: (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v),
  pin: (v: string) => /^[1-9]\d{5}$/.test(v),
}
