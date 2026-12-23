import { useEffect, useRef } from 'react'
import { animate, stagger } from 'animejs'

const soundProjects = [
  { title: 'Genshin Impact', category: 'Game Sound Redesign', file: 'genshin.mp4', poster: 'genshin.jpg' },
  { title: 'Crystal Attack', category: 'Game Sound Redesign', file: 'crystal-attack.mp4', poster: 'crystal-attack.jpg' },
  { title: 'Ice Attack', category: 'Game Sound Redesign', file: 'ice-attack.mp4', poster: 'ice-attack.jpg' },
  { title: 'League of Legends', category: 'Game Sound Redesign', file: 'league-of-legends.mp4', poster: 'league-of-legends.jpg' },
  { title: 'Wuthering Waves', category: 'Game Sound Redesign', file: 'wuthering-waves.mp4', poster: 'wuthering-waves.jpg' },
]

export default function SoundFxGamePage() {
  const projectRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const cards = projectRef.current?.querySelectorAll('.sound-video-card')
    if (!cards?.length) return
    const animation = animate(cards, {
      opacity: [0, 1],
      translateY: [18, 0],
      scale: [.97, 1],
      delay: stagger(55),
      duration: 620,
      ease: 'out(3)',
    })
    return () => { animation.cancel() }
  }, [])

  return (
    <section className="release-page sound-projects-page" aria-label="Sound design videos" ref={projectRef}>
      <div className="release-heading"><h1>Sample Demo</h1></div>
      <div className="release-grid sound-project-grid">
        {soundProjects.map((project) => (
          <article className="release-card sound-video-card" key={project.file}>
            <video controls playsInline preload="none" poster={`/video-posters/${project.poster}`} aria-label={`${project.title} sound design video`}>
              <source src={`/optimized-media/${project.file}`} type="video/mp4" />
            </video>
            <div className="release-details">
              <h2>{project.title}</h2>
              <span className="release-listen">{project.category}</span>
            </div>
          </article>
        ))}
      </div>
      <p className="sound-updating-note">More projects are being added...</p>
    </section>
  )
}
