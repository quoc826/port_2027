import { useEffect, useState } from 'react'
import Footer from './components/Footer'
import Header from './components/Header'
import LoadingBar from './components/LoadingBar'
import MusicPlatforms from './components/MusicPlatforms'
import PixelCats from './components/PixelCats'
import ContactPage from './pages/ContactPage'
import ReleasePage from './pages/ReleasePage'
import SoundFxGamePage from './pages/SoundFxGamePage'
import type { PageName } from './pages/types'

function getCurrentPage(): PageName {
  const legacyPage = window.location.hash.replace(/^#\/?/, '').split('/')[0]
  const pathPage = window.location.pathname.replace(/^\/+|\/+$/g, '')
  const page = legacyPage || pathPage
  return page === 'release' || page === 'sound-fx-game' || page === 'contact' ? page : 'home'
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
    const finishLoading = () => setIsLoading(false)
    const legacyPage = window.location.hash.replace(/^#\/?/, '').split('/')[0]
    if (legacyPage) {
      const page = getCurrentPage()
      window.history.replaceState(null, '', getPagePath(page))
    }
    window.addEventListener('popstate', updatePage)
    if (document.readyState === 'complete') finishLoading()
    else window.addEventListener('load', finishLoading, { once: true })
    return () => {
      window.removeEventListener('popstate', updatePage)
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
    <div className="video-layout">
      <video
        className="wall-video"
        src={isMobileViewport ? '/optimized-media/wall-mobile.mp4' : '/optimized-media/wall.mp4'}
        autoPlay muted loop playsInline preload="auto" poster="/wallpaper/wall-poster.jpg"
      />
      <Header currentPage={currentPage} />
      <main className="video-space">
        {currentPage === 'home' && <MusicPlatforms />}
        {currentPage === 'release' && <ReleasePage />}
        {currentPage === 'sound-fx-game' && <SoundFxGamePage />}
        {currentPage === 'contact' && <ContactPage />}
      </main>
      <PixelCats />
      <Footer />
      <LoadingBar active={isLoading} />
    </div>
  )
}
