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
          <p className="eyebrow">Halloooo esang muwehehehehhehe</p>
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
            <div className="letter-date">December 6,2026</div>
            <h1 className="letter-greeting font-serif">To my favorite person,</h1>
            <div className="letter-copy">
              <p>hello love. i love you heheheh sana magustuhan mo tong gift ko. actually christmas gift ko to sayo AHHAAHAH sorry maaga. balak ko kasi mag ipon nalang sa pasko pang gala natin HAHAAH. i love you so much sang. for now kf-3 muna love ehhehe babawi ako sayo pag may better opportunity na and i pray for us na mabigyan tayo ng better opportunity muwheeh. bat ganto ako gumawa ng letter parang di seryoso eh no? pero sa true sang love na love kita like superrr love kita. im so grateful to have you in my life, sobra sobra ka sa prayers na binigay sakin ni Lord. im so proud of you, you’re so brave para mag patuloy sa work and buhay mo kahit nakakapagod and drain. i love you. mwaa mwaa chupchup 🤗🫶🏾. ang gulo ng letter ko muwehehehehe. salamat sa buhay mo, sang.</p>
            </div>
            <div className="photo-pair" aria-label="Two favorite memories">
              <figure className="memory-photo memory-photo-first">
                <img src="/una.jpg" alt="A favorite walk together beneath the trees" />
                <figcaption>Our First Date</figcaption>
              </figure>
              <figure className="memory-photo memory-photo-second">
                <img src="/pangalawa.jpg" alt="A quiet morning together over coffee" />
                <figcaption>My Favorite Photobooth Picture!</figcaption>
              </figure>
            </div>
            <div className="letter-signoff">
              <span>Best Regards,,</span>
              <span className="signature font-serif">Yocor, Angelo</span>
            </div>
            <span className="paper-heart" aria-hidden="true">♥</span>
          </article>
          <button className="close-note" type="button" onClick={closeLetter}>
            <span aria-hidden="true">←</span> Fold it back up
          </button>
          <p className="letter-footer">Mwaaaaa</p>
        </section>
      )}
    </main>
  )
}
