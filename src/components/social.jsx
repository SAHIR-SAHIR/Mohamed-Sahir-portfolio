import { Mail, MessageCircle } from 'lucide-react'
import { FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa'
import { profile, whatsappLink } from '../data/profile'

// Official brand colours (used only inside social icons)
export const brandColors = {
  whatsapp: '#25D366',
  instagram: '#E1306C',
  linkedin: '#0A66C2',
  email: '#39E58C',
  github: '#EAF4EE',
}

// Central list of social channels used across Hero, Contact, Footer, and the floating widget.
export const socialChannels = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    href: whatsappLink,
    Icon: MessageCircle,
    color: brandColors.whatsapp,
    external: true,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: profile.instagram,
    Icon: FaInstagram,
    color: brandColors.instagram,
    external: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: profile.linkedin,
    Icon: FaLinkedin,
    color: brandColors.linkedin,
    external: true,
  },
  {
    id: 'email',
    label: 'Email',
    href: `mailto:${profile.email}`,
    Icon: Mail,
    color: brandColors.email,
    external: false,
  },
  ...(profile.github
    ? [
        {
          id: 'github',
          label: 'GitHub',
          href: profile.github,
          Icon: FaGithub,
          color: brandColors.github,
          external: true,
        },
      ]
    : []),
]

export const primarySocials = socialChannels.filter((c) =>
  ['whatsapp', 'instagram', 'linkedin'].includes(c.id),
)

export const externalLinkProps = (external) =>
  external ? { target: '_blank', rel: 'noopener noreferrer' } : {}