import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { artworks } from '../data/artworks'

// Adds the dollar sign, thousands separators, and two decimal places
const priceFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD'
})

function ArtworkDetails() {
  // Read the artwork ID from "/gallery/:id" as a string
  const { id } = useParams()
  
  // Local UI state for the cart and save buttons
  const [addedToCart, setAddedToCart] = useState(false)
  const [saved, setSaved] = useState(false)

  const artwork = artworks.find(item => String(item.id) === id)

  // Can happen if the user enters an invalid artwork ID into "/gallery/:id"
  if (!artwork) {
    return (
      <main className="mx-auto w-[65%]">
        <h1 className="mb-6 text-[2.4rem] font-light">
          Artwork not found.
        </h1>

        <Link to="/gallery" className="text-[0.74rem] uppercase tracking-[0.14em] font-light underline underline-offset-4">
          ←&nbsp;&nbsp;Back to gallery
        </Link>
      </main>
    )
  }

  const title = artwork.title ?? 'Untitled'

  const price = artwork.priceCents !== null
    ? priceFormatter.format(artwork.priceCents / 100)
    : 'n/a'

  const dimensions = artwork.dimensions
    ? `${artwork.dimensions.heightCm} x ${artwork.dimensions.widthCm} cm`
    : 'n/a'

  return (
    <main className="relative mx-auto w-[55%]">
      <Link to="/gallery" className="block w-fit mb-4 uppercase tracking-[0.14em] text-[0.74rem] hover:text-stone-950">
        {"< Back to gallery"}
      </Link>

      <div className="grid gap-20 lg:grid-cols-2">
        {/* Artwork */}
        <img
          src={artwork.src}
          alt={artwork.alt || title}
          width={artwork.imageWidth}
          height={artwork.imageHeight}
          className="rounded-md shadow-md"
        />

        {/* Details */}
        <section className="flex flex-col">
          <h1 className="text-[1.2rem] font-light leading-none">
            {title}
          </h1>

          {artwork.description && (
            <p className="text-[0.9rem] mt-8 whitespace-pre-line leading-relaxed text-stone-600">
              {artwork.description}
            </p>
          )}

          <dl className="text-[0.9rem] mt-12 divide-y divide-stone-200 border-y border-stone-200">
            <div className="flex justify-between gap-6 py-6">
              <dt className="text-stone-600">Year painted</dt>
              <dd>{artwork.year ?? 'n/a'}</dd>
            </div>

            <div className="flex justify-between gap-6 py-6">
              <dt className="text-stone-600">Dimensions (H x W)</dt>
              <dd className="text-right">{dimensions}</dd>
            </div>
          </dl>

          {/* Price and buttons */}
          <div className="mt-auto pt-12">
            <p className="text-[1rem] text-stone-600">
              Price
            </p>

            <p className="mt-2 text-[1rem]">
              {price}
            </p>

            {/* Buttons */}
            <div className="mt-8 grid grid-cols-[minmax(0,1fr)_8rem] gap-6">
              <button
                type="button"
                onClick={() => setAddedToCart(true)}
                disabled={addedToCart}
                className="
                  rounded-md bg-stone-900 px-4 py-4 text-[1rem] font-medium
                  text-white transition-colors hover:bg-stone-700 focus-visible:outline-2
                  focus-visible:outline-offset-4 focus-visible:outline-stone-900
                  disabled:bg-stone-600
                "
              >
                {addedToCart ? 'Add to cart' : 'Add to cart'}
              </button>

              <button
                type="button"
                onClick={() => setSaved(previous => !previous)}
                aria-pressed={saved}
                className={`
                  rounded-md border px-4 py-4 text-[1rem] font-medium transition-colors
                  focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-900
                  ${saved ? 'border-stone-900 bg-stone-100' : 'border-stone-300 hover:bg-stone-50'}  
                `}
              >
                {saved ? 'Saved' : 'Save'}
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

export default ArtworkDetails
