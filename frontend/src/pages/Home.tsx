import { artworks, sliderArtworkIds } from '../data/artworks'
import { Link } from 'react-router'
import Slider from '../components/Slider'
import BackgroundSlideshow from '../components/BackgroundSlideshow'

/**
 * Finds all artwork objects with an id that matches an
 * id in sliderArtworkIds, and puts them into an array.
 * 
 * Note: sliderArtworks skips missing artworks, i.e. if
 * sliderArtworkIds requests ids 1, 2, 3 but no artwork
 * exists with an id of 2, then the slider component
 * receives: [artwork1, artwork3]
 */
const sliderArtworks = sliderArtworkIds.flatMap(id => {
  const artwork = artworks.find(artwork => artwork.id === id)

  return artwork ? [artwork] : []
})

const bgArtworkIds = [31, 23, 12]

function Home() {
  const bgArtworks = bgArtworkIds.flatMap(id => {
    const artwork = artworks.find(artwork => artwork.id === id)
    return artwork ? [artwork] : []
  })

  return (
    <main>
      <div className='relative'>
        {/* key allows component to reset state (e.g. activeIndex resets to 0) when bgArtworks changes. */}
        <BackgroundSlideshow
          key={bgArtworks.map(artwork => artwork.id).join(',')}
          artworks={bgArtworks}
        />

        <div
          aria-hidden="true"
          className='pointer-events-none absolute inset-x-0 top-0 h-40 bg-linear-to-b from-black/50 to-transparent'
        >
        </div>
      </div>

      {/* Page header, WIP. Make a component, import it for each page, and pass in props? */}
      <div className="text-center pb-10 pt-15">
        <p className="uppercase tracking-[0.2em] text-[1.6rem]">
          Featured
        </p>
      </div>

      <Slider artworks={sliderArtworks} />

      <div className='mt-9 flex justify-center'>
        <Link to="/gallery" className='slide-button'>
          <span>View All</span>
        </Link>
      </div>
    </main>
  )
}

export default Home
