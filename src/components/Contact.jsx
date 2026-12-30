import { useEffect, useState } from 'react'
import { ArrowRight, Check, Mail, Phone, Pin, WhatsApp } from './Icons'
import { BRAND, EVENT_TYPES, waLink } from '../data'

const EMPTY = { name: '', phone: '', eventType: '', date: '', message: '' }

export default function Contact({ preset }) {
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(null)
  const today = new Date().toISOString().split('T')[0]

  useEffect(() => {
    if (!preset?.type) return
    setSent(null)
    setForm((prev) => ({ ...prev, eventType: preset.type }))
    setErrors((prev) => ({ ...prev, eventType: undefined }))
  }, [preset])

  const update = (key) => (e) => {
    const value = e.target.value
    setForm((prev) => ({ ...prev, [key]: value }))
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const validate = () => {
    const next = {}
    if (form.name.trim().length < 2) next.name = 'Please enter your name.'
    const digits = form.phone.replace(/\D/g, '')
    if (digits.length < 10 || digits.length > 15)
      next.phone = 'Please enter a valid phone number.'
    if (!form.eventType) next.eventType = 'Please choose an event type.'
    if (!form.date) next.date = 'Please choose a date.'
    else if (form.date < today) next.date = 'Please choose today or a future date.'
    if (form.message.trim().length > 600) next.message = 'Please keep the message under 600 characters.'
    return next
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const found = validate()
    setErrors(found)
    if (Object.keys(found).length) {
      const firstKey = Object.keys(found)[0]
      document.getElementById(firstKey)?.focus()
      return
    }

    const text = [
      'Hello Emics Event Management, I would like to plan an event.',
      '',
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Event type: ${form.eventType}`,
      `Event date: ${form.date}`,
      form.message.trim() ? `Message: ${form.message.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n')

    const link = waLink(text)
    window.open(link, '_blank', 'noopener,noreferrer')
    setSent({ name: form.name.trim().split(' ')[0], link })
    setForm(EMPTY)
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-white py-24 md:py-32">
      <div className="shell">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow" data-reveal>
              Contact
            </p>
            <h2
              className="display mt-5 text-[clamp(2.1rem,4.4vw,3.9rem)] uppercase text-forest"
              data-split
            >
              Let&apos;s create something unforgettable.
            </h2>
            <p className="lede mt-6 max-w-md" data-reveal>
              Have an event in mind? Let&apos;s make it extraordinary. Get in touch with our team and
              start planning your special celebration.
            </p>

            <div className="mt-10" data-stagger>
              <a
                href={BRAND.phonePrimaryHref}
                className="group flex items-start gap-4 border-t border-forest/12 py-5"
              >
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-emerald-brand" />
                <span>
                  <span className="label block">Phone</span>
                  <span className="mt-1 block font-display text-xl text-forest transition-colors group-hover:text-emerald-brand">
                    {BRAND.phonePrimary}
                  </span>
                  <span className="mt-0.5 block font-display text-xl text-forest transition-colors group-hover:text-emerald-brand">
                    {BRAND.phoneSecondary}
                  </span>
                </span>
              </a>

              <a
                href={BRAND.emailHref}
                className="group flex items-start gap-4 border-t border-forest/12 py-5"
              >
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-emerald-brand" />
                <span>
                  <span className="label block">Email</span>
                  <span className="mt-1 block break-all font-display text-xl text-forest transition-colors group-hover:text-emerald-brand">
                    {BRAND.email}
                  </span>
                </span>
              </a>

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${BRAND.mapQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-4 border-y border-forest/12 py-5"
              >
                <Pin className="mt-0.5 h-5 w-5 shrink-0 text-emerald-brand" />
                <span>
                  <span className="label block">Location</span>
                  <span className="mt-1 block font-display text-xl text-forest transition-colors group-hover:text-emerald-brand">
                    {BRAND.address}
                  </span>
                </span>
              </a>
            </div>

            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary mt-8 w-full sm:w-auto"
            >
              <WhatsApp className="h-4 w-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          <div className="lg:col-span-7" data-reveal>
            <div className="border border-forest/10 bg-cream p-6 sm:p-9 md:p-11">
              {sent ? (
                <div className="flex min-h-[28rem] flex-col items-start justify-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-forest text-cream">
                    <Check className="h-7 w-7" />
                  </span>
                  <h3 className="display mt-6 text-3xl text-forest">
                    Thank you{sent.name ? `, ${sent.name}` : ''}.
                  </h3>
                  <p className="mt-3 max-w-md text-[0.9rem] font-light leading-[1.8] text-ink/60">
                    Your enquiry is ready. We opened WhatsApp with your details so our team can
                    reply right away. If the chat did not open, use the button below.
                  </p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <a
                      href={sent.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                    >
                      <WhatsApp className="h-4 w-4" />
                      <span>Send on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSent(null)}
                      className="btn btn-outline"
                    >
                      <span>New Enquiry</span>
                      <ArrowRight />
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-2xl text-forest md:text-[1.7rem]">
                      Plan your event
                    </h3>
                    <span className="text-[0.58rem] uppercase tracking-[0.2em] text-forest/40">
                      All fields marked *
                    </span>
                  </div>

                  <div className="mt-7 grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="label">
                        Name *
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Your full name"
                        value={form.name}
                        onChange={update('name')}
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? 'name-error' : undefined}
                        className="field mt-1"
                      />
                      {errors.name && (
                        <p id="name-error" className="mt-1.5 text-[0.7rem] text-[#b42318]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="phone" className="label">
                        Phone *
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder="+91 00000 00000"
                        value={form.phone}
                        onChange={update('phone')}
                        aria-invalid={!!errors.phone}
                        aria-describedby={errors.phone ? 'phone-error' : undefined}
                        className="field mt-1"
                      />
                      {errors.phone && (
                        <p id="phone-error" className="mt-1.5 text-[0.7rem] text-[#b42318]">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="eventType" className="label">
                        Event type *
                      </label>
                      <select
                        id="eventType"
                        name="eventType"
                        required
                        value={form.eventType}
                        onChange={update('eventType')}
                        aria-invalid={!!errors.eventType}
                        aria-describedby={errors.eventType ? 'eventType-error' : undefined}
                        className="field mt-1"
                      >
                        <option value="" disabled>
                          Select a service
                        </option>
                        {EVENT_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                      {errors.eventType && (
                        <p id="eventType-error" className="mt-1.5 text-[0.7rem] text-[#b42318]">
                          {errors.eventType}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="date" className="label">
                        Event date *
                      </label>
                      <input
                        id="date"
                        name="date"
                        type="date"
                        min={today}
                        value={form.date}
                        onChange={update('date')}
                        aria-invalid={!!errors.date}
                        aria-describedby={errors.date ? 'date-error' : undefined}
                        className="field mt-1"
                      />
                      {errors.date && (
                        <p id="date-error" className="mt-1.5 text-[0.7rem] text-[#b42318]">
                          {errors.date}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="message" className="label">
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows="3"
                        maxLength="600"
                        placeholder="Tell us about your celebration, venue and guest count."
                        value={form.message}
                        onChange={update('message')}
                        aria-invalid={!!errors.message}
                        className="field mt-1 resize-none"
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-[0.7rem] text-[#b42318]">{errors.message}</p>
                      )}
                    </div>
                  </div>

                  <button type="submit" className="btn btn-primary mt-8 w-full sm:w-auto">
                    <span>Send Enquiry</span>
                    <ArrowRight />
                  </button>
                  <p className="mt-4 text-[0.68rem] font-light leading-relaxed text-ink/45">
                    Your enquiry opens in WhatsApp, so our team can reply to you directly.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="mt-16 border border-forest/10" data-reveal>
          <div className="flex flex-col gap-2 border-b border-forest/10 px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-display text-xl text-forest">Find us in Malappuram</p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${BRAND.mapQuery}`}
              target="_blank"
              rel="noopener noreferrer"
              className="link-line inline-flex items-center gap-2 text-[0.62rem] uppercase tracking-[0.2em] text-emerald-brand"
            >
              Open in Google Maps <ArrowRight />
            </a>
          </div>
          <iframe
            title="Emics Event Management location on Google Maps"
            src={`https://www.google.com/maps?q=${BRAND.mapQuery}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[340px] w-full bg-cream md:h-[420px]"
            style={{ border: 0 }}
            allowFullScreen
          />
        </div>
      </div>
    </section>
  )
}
