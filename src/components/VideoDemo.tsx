// Business Snapshot Review demonstration video (YouTube 72nfaOfUvow).
// Shows the video's own thumbnail with a play button. The privacy-enhanced
// YouTube player (youtube-nocookie.com) only loads after the visitor clicks
// play, so nothing from the player loads on page view and nothing autoplays.
import { useState } from 'react'

const VIDEO_ID = '72nfaOfUvow'
const TITLE = 'Monetira Business Snapshot Review demonstration'
const THUMBS = [
  `https://i.ytimg.com/vi/${VIDEO_ID}/maxresdefault.jpg`,
  `https://i.ytimg.com/vi/${VIDEO_ID}/hqdefault.jpg`,
]

export default function VideoDemo() {
  const [playing, setPlaying] = useState(false)
  const [thumb, setThumb] = useState(0)

  return (
    <div className="video-frame">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0&modestbranding=1`}
          title={TITLE}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button type="button" className="video-facade" onClick={() => setPlaying(true)} aria-label={`Play video: ${TITLE}`}>
          {thumb < THUMBS.length && (
            <img
              src={THUMBS[thumb]}
              alt=""
              loading="lazy"
              decoding="async"
              onLoad={(e) => {
                // YouTube returns a small grey placeholder when a size doesn't exist
                if (e.currentTarget.naturalWidth <= 120) setThumb((t) => t + 1)
              }}
              onError={() => setThumb((t) => t + 1)}
            />
          )}
          <span className="video-play" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="30" height="30"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
          </span>
        </button>
      )}
    </div>
  )
}
