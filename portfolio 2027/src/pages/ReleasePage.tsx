import { useEffect, useRef } from 'react'
import { animate, stagger } from 'animejs'

export const DEFAULT_SONGS = [
  { id: 'd_shelter', title: 'Shelter', image: 'Shelter-optimized.jpg', link: 'https://social.tunecore.com/linkShare?linkid=k3H1C6M1RWM_4_-Bzfjv4g' },
  { id: 'd_your_voice', title: 'Your Voice Is Still Here', image: 'Your voice is still here-optimized.jpg', link: 'https://social.tunecore.com/linkShare?linkid=JOO2KYqoBDpFK8CRpQU9cg' },
  { id: 'd0', title: 'Renta', image: 'renta.jpg', link: 'https://social.tunecore.com/linkShare?linkid=BHFTysCuEYLxQJkb60hYYA' },
  { id: 'd1', title: 'Night', image: 'night.jpg', link: 'https://social.tunecore.com/linkShare?linkid=GA6i9wxuXTjXwRTKxaR9_A' },
  { id: 'd2', title: 'Light', image: 'ligth.jpg', link: 'https://social.tunecore.com/linkShare?linkid=B1eAd2h9nbgGnfNU_SauQA' },
  { id: 'd3', title: 'Night Light', image: 'nightLight.jpg', link: 'https://social.tunecore.com/linkShare?linkid=nVykxYjeotVIwwNuGaFLmg' },
  { id: 'd4', title: 'Tempus', image: 'tempusImg.jpg', link: 'https://social.tunecore.com/linkShare?linkid=aW6w-UThLqemmCcaffTThQ' },
  { id: 'd5', title: 'Home Night', image: 'homeNight.jpg', link: 'https://social.tunecore.com/linkShare?linkid=GE42QUWmbWZGH1ZcYLrP5Q' },
  { id: 'd6', title: 'Warm Winter', image: 'warmWinter.jpg', link: 'https://social.tunecore.com/linkShare?linkid=S0BhC296BC4yx7E7WAjBCA' },
  { id: 'd7', title: 'Wayfarer', image: 'wayfarer.jpg', link: 'https://social.tunecore.com/linkShare?linkid=-V22ZzKNbLI2k8DA56f9DQ' },
  { id: 'd9', title: 'Night Coffee', image: 'nightCoffe.jpg', link: 'https://social.tunecore.com/linkShare?linkid=KOhU9RvrIWFYcKPLnj4qaw' },
  { id: 'd10', title: "I'm So Tired", image: 'imsoTired.jpg', link: 'https://social.tunecore.com/linkShare?linkid=J5onOn4Qp1Cy19la1EU7nA' },
  { id: 'd30', title: 'If the World Ends', image: 'end.jpg', link: 'https://social.tunecore.com/linkShare?linkid=O-puizwiPMfojKSCAxK4kg' },
  { id: 'd11', title: 'Summer Flowers', image: 'summerFlowers.jpg', link: 'https://social.tunecore.com/linkShare?linkid=K-GrA2FZ16AaQv34P8u-xA' },
  { id: 'd12', title: "Frieren's Love", image: 'frierensLove.jpg', link: 'https://social.tunecore.com/linkShare?linkid=4gRRBPk8o5SxeYOQJT8LCQ' },
  { id: 'd13', title: 'Nazetto No Kibo', image: 'nazettoNoKibo.jpg', link: 'https://social.tunecore.com/linkShare?linkid=jRlzp5jOU_gZITpRO_qEHw' },
  { id: 'd15', title: 'Past', image: 'past.jpg', link: 'https://social.tunecore.com/linkShare?linkid=a-t33wlJNx5S5fdpxmYHow' },
  { id: 'd16', title: 'Maid Coffee', image: 'maidCoffee.jpg', link: 'https://social.tunecore.com/linkShare?linkid=fgzKIGPTyeA5-70MlVZJzg' },
  { id: 'd17', title: 'Alone', image: 'alone.jpg', link: 'https://social.tunecore.com/linkShare?linkid=EswdeQu7Oc8_ZeLkznT6uQ' },
  { id: 'd18', title: 'Wind', image: 'wind.jpg', link: 'https://social.tunecore.com/linkShare?linkid=Z0YL-CfmKRUJ8s3D9PJsVw' },
  { id: 'd19', title: 'Nature', image: 'nature.jpg', link: 'https://social.tunecore.com/linkShare?linkid=5B0lWq6bxzuk1mmFdBE_bQ' },
  { id: 'd20', title: 'Memory', image: 'memory.jpg', link: 'https://social.tunecore.com/linkShare?linkid=MX1-R5iF88FPgvAtD24gIQ' },
  { id: 'd21', title: 'Childhood', image: 'Childhood.jpg', link: 'https://social.tunecore.com/linkShare?linkid=GF2gGI6MYC-nauuazZaCLg' },
  { id: 'd22', title: 'Tempus Dream', image: 'tempusDreamImg.jpg', link: 'https://social.tunecore.com/linkShare?linkid=uiY5SNgTE6bL8QKFqoUyIA' },
  { id: 'd23', title: 'Journey', image: 'journey.jpg', link: 'https://social.tunecore.com/linkShare?linkid=cjgUBg-BtlCHKNLvUXMNxg' },
  { id: 'd24', title: 'Train', image: 'train.jpg', link: 'https://social.tunecore.com/linkShare?linkid=b9acF9KBZECJW2FRi1NZxg' },
  { id: 'd25', title: 'Endless Dream', image: 'endlessDream.jpg', link: 'https://social.tunecore.com/linkShare?linkid=_VNojT7eroauUaMTJ1m_rw' },
  { id: 'd26', title: 'Fantasy', image: 'fantasy.jpg', link: 'https://social.tunecore.com/linkShare?linkid=nCRW0TEeXp1gA-FrCM98bA' },
  { id: 'd27', title: 'I Just Want to Be Alone', image: 'iJustWanttoBeAlone.jpg', link: 'https://social.tunecore.com/linkShare?linkid=GIodo7PBVsYnNtQZv5hbyQ' },
  { id: 'd28', title: 'Hime', image: 'hime.jpg', link: 'https://social.tunecore.com/linkShare?linkid=9kNdXkHPo753A_HvIr5igA' },
]

const publicImage = (image: string) => `/imageMusic/${image.split('/').map(encodeURIComponent).join('/')}`

export default function ReleasePage() {
  const releaseRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const cards = releaseRef.current?.querySelectorAll('.release-card')
    if (!cards?.length) return
    const animation = animate(cards, {
      opacity: [0, 1],
      translateY: [18, 0],
      scale: [.97, 1],
      delay: stagger(28),
      duration: 620,
      ease: 'out(3)',
    })
    return () => { animation.cancel() }
  }, [])

  return (
    <section className="release-page" aria-label="Released music" ref={releaseRef}>
      <div className="release-heading">
        <h1>Music library</h1>
      </div>
      <div className="release-grid">
        {DEFAULT_SONGS.map((song) => (
          <a
            className="release-card"
            key={song.id}
            href={song.link}
            target="_blank"
            rel="noreferrer"
            onMouseEnter={(event) => {
              const image = event.currentTarget.querySelector('img')
              if (image) animate(image, { scale: 1.05, duration: 260, ease: 'out(3)' })
            }}
            onMouseLeave={(event) => {
              const image = event.currentTarget.querySelector('img')
              if (image) animate(image, { scale: 1, duration: 300, ease: 'out(2)' })
            }}
          >
            <img src={publicImage(song.image)} alt={`${song.title} cover art`} loading="lazy" decoding="async" />
            <div className="release-details">
              <h2>{song.title}</h2>
              <span className="release-listen">Listen ↗</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}

