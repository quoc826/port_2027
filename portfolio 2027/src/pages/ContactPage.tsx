import { useEffect, useRef } from 'react'
import { animate, stagger } from 'animejs'

const contacts = [
  { name: 'X', url: 'https://x.com/Lussixuss', icon: '𝕏', tone: 'x' },
  { name: 'Facebook', url: 'https://www.facebook.com/qani090', icon: 'f', tone: 'facebook' },
  { name: 'Gmail', url: 'https://mail.google.com/mail/?view=cm&fs=1&to=lussixussqt@gmail.com', icon: '✉', tone: 'gmail' },
  { name: 'Discord', url: 'https://discord.gg/JZqvycHb', icon: '◒', tone: 'discord' },
]
const contactColors: Record<string, string> = {
  x: 'rgba(40, 40, 40, .34)',
  facebook: 'rgba(24, 119, 242, .34)',
  gmail: 'rgba(234, 67, 53, .32)',
  discord: 'rgba(88, 101, 242, .34)',
}
const runningAnimations = new WeakMap<HTMLElement, ReturnType<typeof animate>>()

function playAnimation(target: HTMLElement, properties: Parameters<typeof animate>[1]) {
  runningAnimations.get(target)?.pause()
  runningAnimations.set(target, animate(target, properties))
}

export default function ContactPage() {
  const panelRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const cards = panelRef.current?.querySelectorAll('.contact-card')
    if (!cards?.length) return
    const entrance = animate(cards, {
      opacity: [0, 1],
      translateX: [48, 0],
      delay: stagger(120),
      duration: 700,
      ease: 'out(3)',
    })
    return () => { entrance.cancel() }
  }, [])

  const animateCard = (card: HTMLAnchorElement, hovering: boolean) => {
    const tone = card.dataset.tone ?? 'x'
    playAnimation(card, {
      scale: hovering ? 1.035 : 1,
      backgroundColor: hovering ? 'rgba(255, 255, 255, .96)' : contactColors[tone],
      borderColor: '#111',
      duration: hovering ? 240 : 300,
      ease: 'out(3)',
    })
    const icon = card.querySelector('.contact-icon')
    if (icon) playAnimation(icon as HTMLElement, { rotate: hovering ? -8 : 0, scale: hovering ? 1.14 : 1, duration: 260, ease: 'out(3)' })
    const arrow = card.querySelector('.platform-arrow')
    if (arrow) playAnimation(arrow as HTMLElement, { translateX: hovering ? 4 : 0, translateY: hovering ? -3 : 0, duration: 260, ease: 'out(3)' })
  }

  return (
    <section className="page contact-page">
      <nav className="platform-panel contact-panel" aria-label="Contact Lussixuss" ref={panelRef}>
        {contacts.map((contact) => (
          <a
            className={`platform-card contact-card contact-${contact.tone}`}
            data-tone={contact.tone}
            href={contact.url}
            target="_blank"
            rel="noreferrer"
            key={contact.name}
            onMouseEnter={(event) => animateCard(event.currentTarget, true)}
            onMouseLeave={(event) => animateCard(event.currentTarget, false)}
          >
            <span className="contact-icon" aria-hidden="true">{contact.icon}</span>
            <span className="platform-name">{contact.name}</span>
            <span className="platform-arrow" aria-hidden="true">↗</span>
          </a>
        ))}
      </nav>
    </section>
  )
}
