type HeaderProps = {
  currentPage: PageName
}

import type { PageName } from '../pages/types'

const links: { id: PageName; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'release', label: 'Releases' },
  { id: 'sound-fx-game', label: 'Sound FX Game' },
  { id: 'commission', label: 'Commission' },
  { id: 'contact', label: 'Contact' },
]

export default function Header({ currentPage }: HeaderProps) {
  return (
    <header className="site-header">
      <a className="site-brand" href="/" aria-label="Lussixuss — Home">
        <img src="/wallpaper/logo.jpg" alt="" />
        <span>Lussixuss</span>
      </a>
      <nav className="nav-links" aria-label="Main navigation">
        {links.map((link) => (
          <a
            key={link.id}
            className={currentPage === link.id ? 'nav-link active' : 'nav-link'}
            href={link.id === 'home' ? '/' : `/${link.id}`}
            aria-current={currentPage === link.id ? 'page' : undefined}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
