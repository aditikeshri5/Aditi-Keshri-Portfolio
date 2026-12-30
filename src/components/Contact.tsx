import { Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { person, web3formsKey } from '../data/portfolio'
import { Reveal, Section, SocialLinks } from './ui'

export default function Contact() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'mail' | 'error'>('idle')

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>
    if (data.botcheck) return
    if (!web3formsKey) {
      const body = `${data.message}\n\nFrom: ${data.name} (${data.email})`
      window.location.href = `mailto:${person.email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}`
      return setState('mail')
    }
    setState('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: web3formsKey, ...data }),
      })
      if (!res.ok || !(await res.json()).success) throw new Error()
      form.reset()
      setState('sent')
    } catch {
      setState('error')
    }
  }

  const message = {
    idle: '', sending: 'Sending your message…', sent: 'Message sent. Thank you for reaching out.',
    mail: `Your email app should now open with the message filled in. If it doesn't, write to ${person.email}.`,
    error: `The message didn't send. Please try again, or write to ${person.email}.`,
  }[state]

  const field = (name: string, label: string, type = 'text', auto = 'off') => (
    <label className="block text-sm">
      <span className="mb-1.5 block text-mist">{label}</span>
      <input className="field" name={name} type={type} autoComplete={auto} required maxLength={150} />
    </label>
  )

  return (
    <Section id="contact" title="Let's Build Something Meaningful.">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <p className="leading-relaxed text-mist">I'm always interested in connecting with people who are building innovative products, exploring technology and solving meaningful problems.</p>
          <p className="mt-4 mb-8 leading-relaxed text-mist">Whether it's an exciting engineering opportunity, a collaborative project or an interesting conversation, I'd love to connect.</p>
          <SocialLinks labelled phone />
        </Reveal>
        <Reveal delay={0.1}>
          <form onSubmit={submit} className="card space-y-4 p-5 sm:p-7">
            <div className="grid gap-4 sm:grid-cols-2">{field('name', 'Name', 'text', 'name')}{field('email', 'Email', 'email', 'email')}</div>
            {field('subject', 'Subject')}
            <label className="block text-sm">
              <span className="mb-1.5 block text-mist">Message</span>
              <textarea className="field resize-y" name="message" rows={6} required maxLength={4000} />
            </label>
            <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} aria-hidden />
            <button className="btn btn-primary w-full sm:w-auto" disabled={state === 'sending'}>
              <Send size={16} aria-hidden /> Send message
            </button>
            <p role="status" className={`text-sm ${state === 'error' ? 'text-rose-300' : 'text-slate-300'}`}>{message}</p>
          </form>
        </Reveal>
      </div>
    </Section>
  )
}
