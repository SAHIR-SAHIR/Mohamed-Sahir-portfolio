import { useState } from 'react'
import { Mail, MapPin, Send, User, Phone, Tag, CheckCircle2, AlertCircle } from 'lucide-react'
import emailjs from '@emailjs/browser'
import { motion, AnimatePresence } from 'framer-motion'
import { profile } from '../data/profile'
import { Reveal, Section } from './ui'
import { socialChannels, externalLinkProps, brandColors } from './social'

// ⚠️ REPLACE THESE WITH YOUR ACTUAL EMAILJS CREDENTIALS
const EMAILJS_SERVICE_ID = 'service_ymx57nu'
const EMAILJS_TEMPLATE_ID = 'template_9y3pjps'
const EMAILJS_PUBLIC_KEY = 'VBWfOB92Bo1zUoAO4'

// Reusable premium input wrapper
const InputGroup = ({ id, label, type = 'text', icon: Icon, value, onChange, required, placeholder, isTextArea }) => {
  const [isFocused, setIsFocused] = useState(false)
  const hasValue = value.length > 0

  return (
    <div className="relative flex flex-col pt-2">
      {/* Floating Label */}
      <label
        htmlFor={id}
        className={`absolute left-11 transition-all duration-200 pointer-events-none z-10 ${
          isFocused || hasValue
            ? '-top-1 text-xs font-semibold text-(--pf-accent) bg-(--pf-bg) px-1'
            : 'top-4 text-sm text-(--pf-muted)'
        }`}
      >
        {label} {required && <span className="text-(--pf-accent)">*</span>}
      </label>

      <div className="relative">
        {Icon && (
          <Icon
            size={18}
            className={`absolute left-4 transition-colors duration-200 ${
              isTextArea ? 'top-4' : 'top-1/2 -translate-y-1/2'
            } ${isFocused ? 'text-(--pf-accent)' : 'text-(--pf-muted)'}`}
          />
        )}
        
        {isTextArea ? (
          <textarea
            id={id}
            name={id}
            required={required}
            value={value}
            onChange={onChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={isFocused ? placeholder : ''}
            rows={5}
            className={`peer w-full rounded-xl border border-(--pf-border) bg-(--pf-bg)/50 px-4 py-3.5 pl-12 text-(--pf-text) outline-none transition-all duration-300 placeholder:text-transparent focus:border-(--pf-accent) focus:bg-(--pf-bg) focus:ring-4 focus:ring-(--pf-accent)/10 resize-none`}
          />
        ) : (
          <input
            id={id}
            name={id}
            type={type}
            required={required}
            value={value}
            onChange={onChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={isFocused ? placeholder : ''}
            className={`peer w-full rounded-xl border border-(--pf-border) bg-(--pf-bg)/50 px-4 py-3.5 pl-12 text-(--pf-text) outline-none transition-all duration-300 placeholder:text-transparent focus:border-(--pf-accent) focus:bg-(--pf-bg) focus:ring-4 focus:ring-(--pf-accent)/10`}
          />
        )}
      </div>
    </div>
  )
}

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [status, setStatus] = useState('idle') // 'idle' | 'sending' | 'success' | 'error'
  const [errorDetail, setErrorDetail] = useState('')

  const update = (e) => {
    if (status === 'success' || status === 'error') {
      setStatus('idle')
      setErrorDetail('')
    }
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const submit = (e) => {
    e.preventDefault()
    if ([EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY].some((v) => v.startsWith('YOUR_'))) {
      console.error('EmailJS credentials are still placeholders - see top of Contact.jsx')
      setStatus('error')
      return
    }
    if (!form.name.trim() || !form.message.trim()) return
    setStatus('sending')

    const templateParams = {
      name: form.name,
      email: form.email,
      phone: form.phone,
      subject: form.subject,
      message: form.message,
      to_email: profile.email, 
    }

    emailjs
      .send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams, EMAILJS_PUBLIC_KEY)
      .then(() => {
        setStatus('success')
        setForm({ name: '', email: '', phone: '', subject: '', message: '' })
      })
      .catch((error) => {
        console.error('Email send failed:', error?.status, error?.text, error)
        setErrorDetail([error?.status, error?.text || error?.message].filter(Boolean).join(' - '))
        setStatus('error')
      })
  }

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Have an Idea? Let's Build Something Amazing."
      intro="Have an interesting product or engineering challenge? Let's connect and build something meaningful."
      alt
    >
      <div className="grid gap-8 lg:grid-cols-12 mt-8">
        {/* LEFT COLUMN: Contact Channels */}
        <Reveal x={-24} y={0} className="min-w-0 space-y-4 lg:col-span-5">
          <div className="mb-6">
            <h3 className="text-xl font-bold text-(--pf-text) mb-2">Contact Information</h3>
            <p className="text-(--pf-muted) text-sm leading-relaxed">
              Fill out the form or reach out through my social channels. I'm currently open to freelance opportunities and full-time roles.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {socialChannels
              .filter((c) => ['whatsapp', 'linkedin', 'email', 'github'].includes(c.id))
              .map(({ id, Icon, label, href, color, external }) => {
                const value = id === 'whatsapp' ? profile.phone : id === 'linkedin' ? 'mohamedsahir7' : id === 'github' ? String(profile.github).replace(/^https?:\/\/(www\.)?github\.com\//, '') : profile.email;
                return (
                  <a
                    key={id}
                    href={href}
                    {...externalLinkProps(!!external)}
                    className="group flex items-center gap-4 rounded-xl border border-(--pf-border) bg-(--pf-bg-alt)/50 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-(--pf-accent)/50 hover:bg-(--pf-bg-alt) hover:shadow-lg hover:shadow-(--pf-accent)/5"
                  >
                    <span
                      className="grid h-12 w-12 shrink-0 place-items-center rounded-xl transition-transform duration-300 group-hover:scale-110 shadow-sm"
                      style={{ backgroundColor: `${color}15`, color: color }}
                    >
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-bold uppercase tracking-widest text-(--pf-muted) mb-0.5">
                        {label}
                      </p>
                      <p className="break-all font-semibold text-(--pf-text) group-hover:text-(--pf-accent) transition-colors">
                        {value}
                      </p>
                    </div>
                  </a>
                )
              })}
          </div>

          <div className="group flex items-center gap-4 rounded-xl border border-(--pf-border) bg-(--pf-bg-alt)/50 p-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-(--pf-accent)/10 text-(--pf-accent) shadow-sm">
              <MapPin size={20} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-widest text-(--pf-muted) mb-0.5">
                Location
              </p>
              <p className="wrap-break-word font-semibold text-(--pf-text)">
                {profile.location}
              </p>
            </div>
          </div>
        </Reveal>

        {/* RIGHT COLUMN: Premium Form */}
        <Reveal x={24} y={0} className="min-w-0 lg:col-span-7">
          <div className="relative overflow-hidden rounded-2xl border border-(--pf-border) bg-(--pf-bg-alt)/30 p-6 sm:p-8 shadow-2xl shadow-black/20 backdrop-blur-sm">
            {/* Ambient background glow */}
            
            
            <form onSubmit={submit} className="relative z-10 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <InputGroup id="name" label="Full Name" icon={User} value={form.name} onChange={update} required placeholder="John Doe" />
                <InputGroup id="email" label="Email Address" type="email" icon={Mail} value={form.email} onChange={update} required placeholder="john@example.com" />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <InputGroup id="phone" label="Phone Number (Optional)" type="tel" icon={Phone} value={form.phone} onChange={update} placeholder="+91 98765 43210" />
                <InputGroup id="subject" label="Subject" icon={Tag} value={form.subject} onChange={update} required placeholder="Project Inquiry" />
              </div>

              <InputGroup id="message" label="Your Message" icon={Send} value={form.message} onChange={update} required placeholder="Tell me about your project..." isTextArea />

              <button
                type="submit"
                disabled={status === 'sending'}
                className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-(--pf-cta) px-6 py-4 text-sm font-bold text-(--pf-on-accent) transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-(--pf-cta)/30 disabled:pointer-events-none disabled:opacity-70"
              >
                {/* Button Shimmer Effect */}
                <span className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/20 to-transparent group-hover:animate-[shimmer_1.5s_infinite]" />
                
                {status === 'sending' ? (
                  <>
                    <svg className="h-5 w-5 animate-spin text-(--pf-on-accent)" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message <Send size={18} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                  </>
                )}
              </button>

              {/* Animated Status Messages */}
              <AnimatePresence mode="wait">
                {status === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2 rounded-lg border border-(--pf-accent)/30 bg-(--pf-accent)/10 p-3 text-sm font-medium text-(--pf-accent)"
                  >
                    <CheckCircle2 size={18} /> Your message has been sent successfully! I'll get back to you soon.
                  </motion.div>
                )}
                {status === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm font-medium text-red-300"
                  >
                    <AlertCircle size={18} className="shrink-0" />
                    <span>
                      Something went wrong. Please try again or email me at {profile.email}.
                      {errorDetail && <span className="mt-1 block text-xs opacity-80">Details: {errorDetail}</span>}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

export default Contact