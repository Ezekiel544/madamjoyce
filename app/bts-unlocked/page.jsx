'use client'
import { useState } from 'react'
import styles from './unlocked.module.css'

const videos = [
  { src: '/bts-unlocked/video1.mp4', label: 'Behind the lens' },
  // Add more videos here when ready:
  // { src: '/bts-unlocked/video2.mp4', label: 'The full setup' },
  // { src: '/bts-unlocked/video3.mp4', label: 'Unfiltered moments' },
]

const photos = [
  // Add photos here when ready:
  // { src: '/bts-unlocked/photo1.jpg', alt: 'BTS Shoot 1', span: 'tall' },
  // { src: '/bts-unlocked/photo2.jpg', alt: 'BTS Shoot 2', span: 'wide' },
  // { src: '/bts-unlocked/photo3.jpg', alt: 'BTS Shoot 3', span: 'normal' },
]

export default function UnlockedPage() {
  const [lightbox, setLightbox] = useState(null)

  return (
    <main className={styles.main}>

      {/* Lightbox — only shows if photos exist */}
      {lightbox !== null && photos.length > 0 && (
        <div className={styles.lightbox} onClick={() => setLightbox(null)}>
          <button className={styles.lightboxClose} onClick={() => setLightbox(null)}>✕</button>
          <img
            src={photos[lightbox].src}
            alt={photos[lightbox].alt}
            className={styles.lightboxImg}
            onClick={e => e.stopPropagation()}
          />
          <div className={styles.lightboxNav}>
            <button
              className={styles.lightboxArrow}
              onClick={e => { e.stopPropagation(); setLightbox(l => (l - 1 + photos.length) % photos.length) }}
            >←</button>
            <span className={styles.lightboxCount}>{lightbox + 1} / {photos.length}</span>
            <button
              className={styles.lightboxArrow}
              onClick={e => { e.stopPropagation(); setLightbox(l => (l + 1) % photos.length) }}
            >→</button>
          </div>
        </div>
      )}

      {/* Nav */}
      <nav className={styles.nav}>
        <span className={styles.logo}>MadamJoyce</span>
        <span className={styles.navTag}>BTS Drop — Members Only</span>
      </nav>

      {/* Hero header */}
      <header className={styles.header}>
        <p className={styles.eyebrow}>You're in, babe ✦</p>
        <h1 className={styles.headline}>Welcome babe 💜<br />here's the full set.</h1>
        <p className={styles.sub}>
          The moments that didn't make the feed. Raw clips,<br />
          and everything in between — just for you.
        </p>
      </header>

      {/* VIDEO SECTION — always on top */}
      <div className={styles.divider}>
        <span>The Clips</span>
      </div>

      <section className={`${styles.videoGrid} ${videos.length === 1 ? styles.videoGridSingle : ''}`}>
        {videos.map((video, i) => (
          <div key={i} className={styles.videoCard}>
            <video
              src={video.src}
              controls
              playsInline
              className={styles.video}
            />
            <p className={styles.videoLabel}>{video.label}</p>
          </div>
        ))}
      </section>

      {/* PHOTO SECTION — only shows when photos are added */}
      {photos.length > 0 && (
        <>
          <div className={styles.divider}>
            <span>The Shoot</span>
          </div>
          <section className={styles.photoGrid}>
            {photos.map((photo, i) => (
              <div
                key={i}
                className={`${styles.photoCell} ${styles[photo.span]}`}
                onClick={() => setLightbox(i)}
              >
                <img src={photo.src} alt={photo.alt} className={styles.photo} />
                <div className={styles.photoOverlay}>
                  <span className={styles.photoZoom}>↗</span>
                </div>
              </div>
            ))}
          </section>
        </>
      )}

      {/* Footer */}
      <footer className={styles.footer}>
        <span className={styles.logo}>MadamJoyce</span>
        <p className={styles.footerSub}>Thank you for being here 💜</p>
      </footer>

    </main>
  )
}