'use client'
import { useState } from 'react'
import styles from './bts.module.css'

export default function BTSPage() {
  const [showForm, setShowForm] = useState(false)
  const [firstName, setFirstName] = useState('')
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    setErrorMsg('')
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ firstName, email }),
      })
      const data = await res.json()
      if (!res.ok) {
        setErrorMsg(data.error || 'Something went wrong.')
        setStatus('error')
        return
      }
      setStatus('success')
    } catch (err) {
      setErrorMsg('Network error. Please try again.')
      setStatus('error')
    }
  }

  return (
    <main className={styles.main}>
      <div className={styles.heroBg}>
        <img
          src="/bts/hero.jpg"
          alt="MadamJoyce BTS"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center center',
          }}
        />
        <div className={styles.heroOverlay} />
      </div>

      <nav className={styles.nav}>
        <span className={styles.logo}>MadamJoyce</span>
      </nav>

      <div className={styles.heroContent}>

        {status === 'loading' && (
          <div className={styles.statusCard}>
            <div className={styles.spinner} />
            <p className={styles.statusText}>Sending your invite...</p>
          </div>
        )}

        {status === 'success' && (
          <div className={styles.statusCard}>
            <div className={styles.successIcon}>✦</div>
            <h2 className={styles.successHeadline}>Check your inbox 💜</h2>
            <p className={styles.statusText}>
              We sent you a verification email. Click the link to unlock the full BTS shoot.
            </p>
            <p className={styles.statusSub}>Can't find it? Check your spam folder.</p>
          </div>
        )}

        {status !== 'loading' && status !== 'success' && !showForm && (
          <div className={styles.heroText}>
            <p className={styles.eyebrow}>Exclusive Access Only</p>
            <h1 className={styles.headline}>For the girls<br />who get it</h1>
            <button className={styles.ctaBtn} onClick={() => setShowForm(true)}>
              Unlock the BTS Shoot
            </button>
          </div>
        )}

        {status !== 'loading' && status !== 'success' && showForm && (
          <div className={styles.formCard}>
            <button className={styles.backBtn} onClick={() => setShowForm(false)}>
              ← Back
            </button>
            <h2 className={styles.formHeadline}>
              Enter your details to unlock the full shoot
            </h2>
            <p className={styles.formSub}>
              Extra photos, exclusive clips, and the moments that didn't make the feed.
              We'll send you a quick verification email first.
            </p>
            <form onSubmit={handleSubmit} className={styles.form}>
              <input
                type="text"
                placeholder="First name *"
                value={firstName}
                onChange={e => setFirstName(e.target.value)}
                className={styles.input}
              />
              <input
                type="email"
                placeholder="Your email address *"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                className={styles.input}
              />
              <button
                type="submit"
                className={styles.submitBtn}
              >
                Get Access 
              </button>
              {status === 'error' && (
                <p className={styles.errorMsg}>{errorMsg}</p>
              )}
              <p className={styles.disclaimer}>No spam, ever. Unsubscribe anytime.</p>
            </form>
          </div>
        )}

      </div>
    </main>
  )
}