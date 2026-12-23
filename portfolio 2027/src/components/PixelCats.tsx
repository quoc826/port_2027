const cats = [
  { image: 'cat%201.png', name: 'orange cat' },
  { image: 'cat%201.6.png', name: 'gray cat' },
  { image: 'cat%201.9.png', name: 'pink cat' },
]

export default function PixelCats() {
  return (
    <div className="cat-runway" aria-hidden="true">
      {cats.map((cat, index) => (
        <span className={`cat-runner cat-runner-${index + 1}`} key={cat.name}>
          <span
            className="pixel-cat"
            role="img"
            aria-label={cat.name}
            style={{ backgroundImage: `url('/cat%20pack/${cat.image}')` }}
          />
        </span>
      ))}
    </div>
  )
}
