import { useState } from 'react'
import chevronLeft from '../assets/chevron-left.svg'
import chevronRight from '../assets/chevron-right.svg'

// Chevron styling
const chevron = `duration-150 cursor-pointer`

const messages = [
  "The world's greatest art portfolio.",
  "Oil, watercolor, and pencil.",
  "Designed by Gary L."
]

function AnnouncementBar() {
  const [messageIndex, setMessageIndex] = useState(0)

  // Message navigation functions
  function previousMessage() {
    setMessageIndex(index => (index - 1 + messages.length) % messages.length)
  }
  function nextMessage() {
    setMessageIndex(index => (index + 1) % messages.length)
  }

  return (
    <div className="flex items-center justify-center py-2 gap-2">
      <button
        type="button"
        onClick={previousMessage}
        className={chevron}
      >
        <img src={chevronLeft} alt="" className="size-4" />
      </button>

      <p
        key={messageIndex}
        className="
          message-fade-in w-75 truncate shrink-0 text-center
          uppercase tracking-[0.14em] text-[0.63rem]
        "
      >
        {messages[messageIndex]}
      </p>

      <button
        type="button"
        onClick={nextMessage}
        className={chevron}
      >
        <img src={chevronRight} alt="" className="size-4" />
      </button>
    </div>
  )
}

export default AnnouncementBar
