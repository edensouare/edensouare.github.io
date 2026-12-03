import React, { useState } from 'react'

export default function ImageCarousel({ images, title, itemLabel = 'image' }) {
  const [currentIndex, setCurrentIndex] = useState(0)

  if (!Array.isArray(images) || images.length === 0) return null

  const showPrevious = () => {
    setCurrentIndex(index => (index === 0 ? images.length - 1 : index - 1))
  }

  const showNext = () => {
    setCurrentIndex(index => (index + 1) % images.length)
  }

  const currentImage = images[currentIndex]
  const imageSrc = typeof currentImage === 'string' ? currentImage : currentImage.src
  const imageAlt = typeof currentImage === 'string'
    ? `${title}, image ${currentIndex + 1} of ${images.length}`
    : currentImage.alt
  const imageCaption = typeof currentImage === 'string' ? null : currentImage.caption

  return (
    <div className="image-carousel" aria-label={`${title} image gallery`}>
      <div className="carousel-viewport">
        <img
          className="detail-image"
          src={`/${imageSrc.replace(/^\//, '')}`}
          alt={imageAlt}
        />
        {images.length > 1 && (
          <>
            <button
              className="carousel-button carousel-button-previous"
              type="button"
              onClick={showPrevious}
              aria-label={`Show previous ${itemLabel}`}
            >
              <span aria-hidden="true">&#8592;</span>
            </button>
            <button
              className="carousel-button carousel-button-next"
              type="button"
              onClick={showNext}
              aria-label={`Show next ${itemLabel}`}
            >
              <span aria-hidden="true">&#8594;</span>
            </button>
          </>
        )}
      </div>
      {imageCaption && (
        <p className="carousel-caption-text" aria-live="polite">{imageCaption}</p>
      )}
      {images.length > 1 && (
        <div className="carousel-controls">
          <span aria-live="polite">{itemLabel === 'slide' ? 'Slide' : 'Image'} {currentIndex + 1} of {images.length}</span>
          <div className="carousel-dots" aria-label={`Choose ${itemLabel}`}>
            {images.map((image, index) => (
              <button
                key={`${typeof image === 'string' ? image : image.src}-${index}`}
                className={`carousel-dot ${index === currentIndex ? 'is-active' : ''}`}
                type="button"
                onClick={() => setCurrentIndex(index)}
                aria-label={`Show ${itemLabel} ${index + 1}`}
                aria-current={index === currentIndex ? 'true' : undefined}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}