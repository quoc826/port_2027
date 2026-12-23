import type { CSSProperties } from 'react'

const loadingCats = ['cat%201.png', 'cat%201.6.png', 'cat%201.9.png']

export default function LoadingBar({ active }: { active: boolean }) {
  if (!active) return null

  return (
    <div className="loading-screen" role="status" aria-live="polite" aria-label="Loading website">
      <div className="loading-content">
        <span className="loading-label">Loading...</span>
        <div className="loading-track">
          <div className="loading-fill" />
          {loadingCats.map((image, index) => (
            <span
              className="loading-cat"
              key={image}
              style={{ animationDelay: `${-index * 0.55}s` } as CSSProperties}
            >
              <span className="loading-cat-sprite" style={{ backgroundImage: `url('/cat%20pack/${image}')` }} />
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
