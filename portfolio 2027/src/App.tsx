import { useEffect, useState } from 'react'
import Footer from './components/Footer'
import Header from './components/Header'
import LoadingBar from './components/LoadingBar'
import MusicPlatforms from './components/MusicPlatforms'
import PixelCats from './components/PixelCats'
import ContactPage from './pages/ContactPage'
import CommissionPage from './pages/CommissionPage'
import ReleasePage from './pages/ReleasePage'
import SoundFxGamePage from './pages/SoundFxGamePage'
import type { PageName } from './pages/types'

function getPageFromPath(pathname: string): PageName | null {
  const page = pathname.replace(/^\/+|\/+$/g, '')
  if (!page || page === 'home') return 'home'
  return page === 'release' || page === 'sound-fx-game' || page === 'contact' || page === 'commission' ? page : null
}

function getCurrentPage(): PageName {
  const legacyPage = window.location.hash.replace(/^#\/?/, '').split('/')[0]
  return legacyPage ? getPageFromPath(`/${legacyPage}`) ?? 'home' : getPageFromPath(window.location.pathname) ?? 'home'
}

function getPagePath(page: PageName): string {
  return page === 'home' ? '/' : `/${page}`
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageName>(getCurrentPage)
  const [isLoading, setIsLoading] = useState(() => document.readyState !== 'complete')
  const [isMobileViewport, setIsMobileViewport] = useState(() => window.matchMedia('(max-width: 768px)').matches)

  useEffect(() => {
    const updatePage = () => setCurrentPage(getCurrentPage())
    const navigateInternally = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const target = event.target
      if (!(target instanceof Element)) return
      const link = target.closest<HTMLAnchorElement>('a[href]')
      if (!link || link.target && link.target !== '_self' || link.hasAttribute('download')) return

      const destination = new URL(link.href, window.location.href)
      const page = destination.origin === window.location.origin ? getPageFromPath(destination.pathname) : null
      if (!page) return

      event.preventDefault()
      if (destination.pathname !== window.location.pathname || destination.search !== window.location.search || destination.hash !== window.location.hash) {
        window.history.pushState(null, '', `${destination.pathname}${destination.search}${destination.hash}`)
        setCurrentPage(page)
        window.scrollTo(0, 0)
      }
    }
    const finishLoading = () => setIsLoading(false)
    const legacyPage = window.location.hash.replace(/^#\/?/, '').split('/')[0]
    if (legacyPage) {
      const page = getCurrentPage()
      window.history.replaceState(null, '', getPagePath(page))
    }
    window.addEventListener('popstate', updatePage)
    document.addEventListener('click', navigateInternally)
    if (document.readyState === 'complete') finishLoading()
    else window.addEventListener('load', finishLoading, { once: true })
    return () => {
      window.removeEventListener('popstate', updatePage)
      document.removeEventListener('click', navigateInternally)
      window.removeEventListener('load', finishLoading)
    }
  }, [])

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 768px)')
    const updateViewport = (event: MediaQueryListEvent) => setIsMobileViewport(event.matches)
    mediaQuery.addEventListener('change', updateViewport)
    return () => mediaQuery.removeEventListener('change', updateViewport)
  }, [])

  return (
    <div className={currentPage === 'commission' ? 'video-layout commission-view' : 'video-layout'}>
      <video
        className="wall-video"
        src={isMobileViewport ? '/optimized-media/wall-mobile.mp4' : '/optimized-media/wall.mp4'}
        autoPlay muted loop playsInline preload="auto" poster="/wallpaper/wall-poster.jpg"
      />
      {currentPage === 'commission' && <div className="commission-backdrop" aria-hidden="true" />}
      <Header currentPage={currentPage} />
      <main className="video-space">
        {currentPage === 'home' && <MusicPlatforms />}
        {currentPage === 'release' && <ReleasePage />}
        {currentPage === 'sound-fx-game' && <SoundFxGamePage />}
        {currentPage === 'contact' && <ContactPage />}
        {currentPage === 'commission' && <CommissionPage />}
      </main>
      <PixelCats />
      <Footer />
      <LoadingBar active={isLoading} />
    </div>
  )
}
