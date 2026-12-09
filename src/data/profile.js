// Central configuration for all contact + social information.
// Update this file only when contact details change.
export const profile = {
  name: 'Mohamed Sahir',
  role: 'Full Stack Software Developer',
  location: 'Chennai, Tamil Nadu, India',
  email: 'mohamedsahir.web@gmail.com',

  // Phone & WhatsApp
  phone: '+91 9361280160',
  whatsappNumber: '+919361280160',
  whatsapp: 'https://wa.me/919361280160',

  // Social profiles
  linkedin: 'https://www.linkedin.com/in/mohamedsahir7',
  instagram: 'https://www.instagram.com/sxhir___/',
  instagramHandle: '@sxhir___',
  github: '', // Add your full GitHub URL; links stay hidden while empty.

  // File served from /public. Set to '' to hide the resume link.
  resume: '/resume.pdf',
}

// Prefilled message used by social links (WhatsApp main channel)
export const whatsappMessage =
  'Hello Sahir, I visited your portfolio and would like to connect with you regarding a professional opportunity.'

// Dedicated message used by the floating WhatsApp widget
export const whatsappFloatingMessage =
  'Hello Sahir, I visited your portfolio and would like to connect with you regarding a professional opportunity.'

// Helper: WhatsApp deep link with the prefilled message
export const whatsappLink = `${profile.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`

// Helper: floating widget deep link
export const whatsappFloatingLink = `${profile.whatsapp}?text=${encodeURIComponent(
  whatsappFloatingMessage,
)}`

export const navLinks = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Experience', id: 'experience' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Contact', id: 'contact' },
]