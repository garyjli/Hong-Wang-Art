import { useEffect, useState } from 'react'
import type { Artwork } from '../data/artworks'

function BackgroundSlideshow({ artworks }: { artworks: Artwork[] }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [loadedIds, setLoadedIds] = useState<number[]>([])

  const nextIndex = (activeIndex + 1) % artworks.length
  const nextReady = loadedIds.includes(artworks[nextIndex].id)

  useEffect(() => {
    if (artworks.length < 2 || !nextReady) return

    const timer = window.setTimeout(() => {
      setActiveIndex(nextIndex)
    }, 5000)

    return () => window.clearTimeout(timer)
  }, [artworks.length, nextReady, nextIndex])

  return (
    <div className="relative aspect-1200/690">
      {artworks.map((artwork, index) => (
        <img
          key={artwork.id}
          src={artwork.src}
          alt={artwork.alt}
          aria-hidden={index !== activeIndex}
          fetchPriority={index === 0 ? 'high' : 'auto'}
          onLoad={() => setLoadedIds(ids => [...ids, artwork.id])}
          className={`
            absolute inset-0 size-full object-cover 
            transition-opacity duration-800 
            ${index === activeIndex ? 'opacity-100' : 'opacity-0'}
          `}
        />
      ))}
    </div>
  )
}

export default BackgroundSlideshow
