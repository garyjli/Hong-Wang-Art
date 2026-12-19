import { useRef, useState } from 'react'
import type { Artwork } from '../data/artworks'
import chevronLeft from '../assets/chevron-left.svg'
import chevronRight from '../assets/chevron-right.svg'

type SliderProps = {
  artworks: Artwork[]
}

const sliderButtonClass = `
  transition-opacity duration-250 ease-[ease] enabled:hover:opacity-50 
  absolute top-[44%] -translate-y-1/2 cursor-pointer rounded-full p-3 
  disabled:cursor-default disabled:opacity-50
`

/**
 * Receiving { artworks } destructures the props object.
 * 
 * This Slider component receives an "artworks" prop from the Home component.
 */
function Slider({ artworks }: SliderProps) {
  // Reference for the slider component
  const sliderRef = useRef<HTMLDivElement>(null)

  /**
   * Tracks the currently visible artwork's index in the artworks array.
   * Remembers the value between renders. "useState" tells React to re-render
   * (AKA run the entire Slider() function again) when the value changes,
   * which updates the dots and title.
   */
  const [activeIndex, setActiveIndex] = useState(0)
  const activeArtwork = artworks[activeIndex]

  function handleScroll() {
    const slider = sliderRef.current
    if (!slider) return

    const index = Math.round(slider.scrollLeft / slider.clientWidth)

    /**
     * Keep the index bounded between 0 and artworks.length - 1.
     * This prevents Math.round from rounding to an out-of-bounds index on
     * mobile Safari if the user scrolls the slider beyond the first or last image.
     */
    setActiveIndex(Math.max(0, Math.min(index, artworks.length - 1)))
  }

  function scrollToArtwork(index: number) {
    const slider = sliderRef.current
    if (!slider) return

    slider.scrollTo({
      left: index * slider.clientWidth
    })
  }

  return (
    <section className="text-center">
      {/* Slider + dots container */}
      <div className="w-[90%] mx-auto">

        {/* Slider container */}
        <div className="relative">

          {/* Slider itself */}
          <div
            ref={sliderRef}
            onScroll={handleScroll}
            className="
              flex h-120 overflow-x-scroll snap-x snap-mandatory scroll-smooth rounded-lg
              shadow-xl [-webkit-overflow-scrolling:touch] [&::-webkit-scrollbar]:hidden
            "
          >
            {artworks.length === 0 ? (
              // Render this message when no artwork objects are received by this component
              <div className="relative text-[0.9rem] w-full top-[40%]">
                <p>No artwork to display.</p>
              </div>
            ) : (
              artworks.map(artwork => (
                <div
                  key={artwork.id}
                  className="h-full w-full min-w-0 shrink-0 snap-center"
                >
                  <img
                    src={artwork.src}
                    alt={artwork.alt}
                    draggable={false}
                    className="h-full w-full object-contain select-none"
                  />
                </div>
              ))
            )}
          </div>

          {/* Slider left and right buttons */}
          {artworks.length > 0 && (
            <>
              <button
                type="button"
                aria-label="Previous artwork"
                onClick={() => scrollToArtwork(activeIndex - 1)}
                disabled={activeIndex === 0}
                className={`${sliderButtonClass} left-[20%]`}
              >
                <img src={chevronLeft} alt="" className="size-12" />
              </button>

              <button
                type="button"
                aria-label="Next artwork"
                onClick={() => scrollToArtwork(activeIndex + 1)}
                disabled={activeIndex === artworks.length - 1}
                className={`${sliderButtonClass} right-[20%]`}
              >
                <img src={chevronRight} alt="" className="size-12" />
              </button>
            </>
          )}

        </div>

        {/* Dots -- Keep this rendered as long as there are available artworks */}
        {artworks.length > 0 && (
          <div className="mt-8 flex justify-center items-center gap-7">
            {artworks.map((artwork, index) => (
              <button
                key={artwork.id}
                type="button"
                onClick={() => scrollToArtwork(index)}
                className="grid place-items-center rounded-full cursor-pointer"
              >
                <span
                  className={`
                    size-2.5 rounded-full bg-[darkgray] transition-opacity duration-300
                    ${index === activeIndex ? 'opacity-100' : 'opacity-30'}
                  `}
                />
              </button>
            ))}
          </div>
        )}

      </div>

      {/* Artwork Title -- Keep this rendered only when the particular artwork exists */}
      {activeArtwork && (
        <div className="mt-8">
          <p
            key={activeArtwork.id}
            className="uppercase text-[0.9rem] tracking-[0.14em] animate-[partialFadeIn_500ms_ease]"
          >
            {activeArtwork.title}
          </p>
        </div>
      )}
    </section>
  )
}

export default Slider
