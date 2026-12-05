'use client'

import { useState } from 'react'

export function LoveLetter() {
  const [isOpen, setIsOpen] = useState(false)
  const [showLetter, setShowLetter] = useState(false)

  function openLetter() {
    setIsOpen(true)
    window.setTimeout(() => setShowLetter(true), 760)
  }

  function closeLetter() {
    setShowLetter(false)
    setIsOpen(false)
  }

  return (
    <main className={`keepsake-shell font-sans ${isOpen ? 'is-open' : ''}`}>
      <div className="page-grain" aria-hidden="true" />
      {!showLetter ? (
        <section className={`envelope-scene ${isOpen ? 'opening' : ''}`} aria-label="A letter for you">
          <p className="eyebrow">A LITTLE SOMETHING, JUST FOR YOU</p>
          <h1 className="invitation font-serif">I have something<br />for you<span className="period">.</span></h1>
          <button
            className="envelope-button"
            type="button"
            aria-label="Open your love letter"
            onClick={openLetter}
            disabled={isOpen}
          >
            <span className="envelope" aria-hidden="true">
              <span className="envelope-back" />
              <span className="envelope-paper"><span>my favorite person</span></span>
              <span className="envelope-front" />
              <span className="envelope-flap" />
              <span className="wax-seal"><span>♥</span></span>
            </span>
            <span className="open-prompt">Click to open <span aria-hidden="true">↗</span></span>
          </button>
          <p className="scene-note">A note from me to you</p>
        </section>
      ) : (
        <section className="letter-experience" aria-label="Your love letter">
          <header className="letter-topline">
            <span>FOR YOU, ALWAYS</span>
            <span className="topline-heart" aria-hidden="true">♥</span>
          </header>
          <article className="letter-paper">
            <div className="letter-date">A day worth keeping · October 14</div>
            <h1 className="letter-greeting font-serif">To my favorite person,</h1>
            <div className="letter-copy">
              <p>I don&apos;t think you know how often the smallest things remind me of you. The way the light comes in on a slow morning. A song I wasn&apos;t expecting. The feeling of being exactly where I&apos;m meant to be.</p>
              <p>Somehow, ordinary days have become my favorite ones, just because I get to share them with you. Thank you for making room for all of me, and for making even the quiet moments feel like something I want to remember.</p>
            </div>
            <div className="photo-pair" aria-label="Two favorite memories">
              <figure className="memory-photo memory-photo-first">
                <img src="/our-first-walk.png" alt="A favorite walk together beneath the trees" />
                <figcaption>that long way home</figcaption>
              </figure>
              <figure className="memory-photo memory-photo-second">
                <img src="/sunday-morning.png" alt="A quiet morning together over coffee" />
                <figcaption>slow sunday mornings</figcaption>
              </figure>
            </div>
            <div className="letter-signoff">
              <span>All my love,</span>
              <span className="signature font-serif">Yours, always</span>
            </div>
            <span className="paper-heart" aria-hidden="true">♥</span>
          </article>
          <button className="close-note" type="button" onClick={closeLetter}>
            <span aria-hidden="true">←</span> Fold it back up
          </button>
          <p className="letter-footer">Made with love, for you and only you</p>
        </section>
      )}
    </main>
  )
}
