import { useEffect, useRef } from 'react'
import { animate, stagger } from 'animejs'

type PlatformName = 'Spotify' | 'Apple Music' | 'SoundCloud' | 'YouTube Music' | 'Commission'

const musicProfiles: { name: PlatformName; url: string }[] = [
  { name: 'Spotify', url: 'https://open.spotify.com/artist/3tF1oOHGJrAnPkHSYK3J1w' },
  { name: 'Apple Music', url: 'https://music.apple.com/us/artist/lussixuss/1788668585' },
  { name: 'SoundCloud', url: 'https://soundcloud.com/lussixuss' },
  { name: 'YouTube Music', url: 'https://music.youtube.com/channel/UCL36L9scTboPHxUBaRrS2pg' },
  { name: 'Commission', url: '/commission' },
]

function PlatformIcon({ platform }: { platform: PlatformName }) {
  if (platform === 'Spotify') {
    return <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="currentColor"/><path d="M6.5 9.3c3.8-1.1 8.1-.7 11.2 1.1M7.5 12.2c3.1-.8 6.5-.5 9.2 1M8.4 15c2.4-.6 4.9-.3 7 0" fill="none" stroke="#172018" strokeLinecap="round" strokeWidth="1.5"/></svg>
  }
  if (platform === 'Apple Music') {
    return <svg viewBox="0 0 24 24"><path fill="currentColor" d="M16.7 12.8c0-2.2 1.8-3.2 1.9-3.3a4.2 4.2 0 0 0-3.3-1.8c-1.4-.1-2.7.8-3.4.8-.7 0-1.8-.8-3-.8a4.4 4.4 0 0 0-3.7 2.3c-1.6 2.8-.4 7 1.1 9.2.7 1.1 1.5 2.3 2.6 2.2 1-.1 1.4-.7 2.7-.7 1.2 0 1.6.7 2.7.7 1.1 0 1.8-1.1 2.5-2.2.8-1.2 1.1-2.3 1.1-2.3s-2.2-.9-2.2-4.1ZM14.5 6.3c.6-.8 1-1.9.9-3-.9 0-2.1.6-2.7 1.4-.6.7-1.1 1.8-.9 2.8 1 .1 2.1-.5 2.7-1.2Z" transform="translate(0 -1) scale(.92) translate(1 1)"/></svg>
  }
  if (platform === 'SoundCloud') {
    return <svg viewBox="0 0 24 24"><path fill="currentColor" d="M2 14.1c0-.5.4-.9.9-.9s.9.4.9.9v4.2c0 .5-.4.9-.9.9s-.9-.4-.9-.9v-4.2Zm2.5-1.6c0-.5.4-.9.9-.9s.9.4.9.9v5.8c0 .5-.4.9-.9.9s-.9-.4-.9-.9v-5.8ZM7 10.8c0-.5.4-.9.9-.9s.9.4.9.9v7.5c0 .5-.4.9-.9.9s-.9-.4-.9-.9v-7.5Zm2.5 1.4a6.1 6.1 0 0 1 11.9 1.9 3.4 3.4 0 0 1-.6 6.7H9.5v-8.6Z"/></svg>
  }
  if (platform === 'YouTube Music') {
    return <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="currentColor"/><path d="m10 8 6 4-6 4V8Z" fill="#1a1a1a"/></svg>
  }
  return <svg viewBox="0 0 24 24"><path d="M3.5 6.5h17v11h-17z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/><path d="m4.5 7.5 7.5 6 7.5-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
}

type PlatformPalette = {
  background: string
}

const platformPalettes: Record<PlatformName, PlatformPalette> = {
  Spotify: { background: 'rgba(30, 215, 96, .30)' },
  'Apple Music': { background: 'rgba(255, 107, 128, .28)' },
  SoundCloud: { background: 'rgba(255, 118, 41, .28)' },
  'YouTube Music': { background: 'rgba(255, 51, 75, .26)' },
  Commission: { background: 'rgba(240, 120, 158, .34)' },
}

const hoverAnimations = new WeakMap<HTMLElement, ReturnType<typeof animate>>()

function playHoverAnimation(target: HTMLElement, properties: Parameters<typeof animate>[1]) {
  hoverAnimations.get(target)?.pause()
  const animation = animate(target, properties)
  hoverAnimations.set(target, animation)
}

function animateCard(card: HTMLAnchorElement, isHovering: boolean) {
  const platformName = card.querySelector('.platform-name')?.textContent as PlatformName | null
  const palette = platformName && platformName in platformPalettes
    ? platformPalettes[platformName]
    : platformPalettes.Spotify
  const duration = isHovering ? 260 : 320

  playHoverAnimation(card, {
    scale: isHovering ? 1.035 : 1,
    ...(platformName === 'Commission' ? {} : { backgroundColor: isHovering ? 'rgba(255, 255, 255, .96)' : palette.background }),
    borderColor: '#111',
    duration,
    ease: isHovering ? 'out(3)' : 'out(2)',
  })

  const icon = card.querySelector('.platform-icon')
  const arrow = card.querySelector('.platform-arrow')

  if (icon) {
    playHoverAnimation(icon as HTMLElement, {
      rotate: isHovering ? -8 : 0,
      scale: isHovering ? 1.14 : 1,
      duration,
      ease: 'out(3)',
    })
  }

  if (arrow) {
    playHoverAnimation(arrow as HTMLElement, {
      translateX: isHovering ? 4 : 0,
      translateY: isHovering ? -3 : 0,
      duration,
      ease: 'out(3)',
    })
  }
}

export default function MusicPlatforms() {
  const panelRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const cards = panelRef.current?.querySelectorAll('.platform-card')
    if (!cards?.length) return

    const animation = animate(cards, {
      opacity: [0, 1],
      translateX: [56, 0],
      delay: stagger(130),
      duration: 800,
      ease: 'out(3)',
    })

    return () => {
      animation.cancel()
    }
  }, [])

  return (
    <nav className="platform-panel" aria-label="Listen to Lussixuss" ref={panelRef}>
      {musicProfiles.map((profile) => (
        <a
          className={profile.name === 'Commission' ? 'platform-card commission-card' : 'platform-card'}
          href={profile.url}
          target={profile.name === 'Commission' ? undefined : '_blank'}
          rel={profile.name === 'Commission' ? undefined : 'noreferrer'}
          key={profile.name}
          onMouseEnter={(event) => animateCard(event.currentTarget, true)}
          onMouseLeave={(event) => animateCard(event.currentTarget, false)}
        >
          <span className={`platform-icon icon-${profile.name.toLowerCase().replaceAll(' ', '-')}`} aria-hidden="true">
            {profile.name === 'Commission'
              ? <img className="commission-logo" src="/wallpaper/logo.jpg" alt="" />
              : <PlatformIcon platform={profile.name} />}
          </span>
          <span className="platform-name">{profile.name}</span>
          <span className="platform-arrow" aria-hidden="true">?</span>
        </a>
      ))}
    </nav>
  )
}


