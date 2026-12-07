import { useEffect, useRef, useState } from 'react'
import { navigation, plates, studio } from './content.js'
import { Arrow, CrownMark, Spark } from './Marks.jsx'

export function Wordmark() {
  return <a className="wordmark" href="#home" aria-label="Madebysydnee home">MADEBYSYDNEE<sup aria-hidden="true">™</sup></a>
}

export function BookButton({ onBook, children = 'Book your ritual', compact = false }) {
  return <button type="button" className={`book-button ${compact ? 'compact' : ''}`} onClick={onBook}>
    {children}<Arrow />
  </button>
}

export function SiteHeader({ onBook }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const menuButton = useRef(null)
  const header = useRef(null)
  useEffect(() => {
    const wide = matchMedia('(min-width: 800px)')
    const close = () => setOpen(false)
    wide.addEventListener('change', close)
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id)
    }, { rootMargin: '0px 0px -55% 0px' })
    navigation.forEach(({ id }) => observer.observe(document.getElementById(id)))
    return () => { wide.removeEventListener('change', close); observer.disconnect() }
  }, [])
  useEffect(() => {
    if (!open) return
    const dismiss = e => {
      if (e.key === 'Escape') { setOpen(false); menuButton.current.focus() }
    }
    const outside = e => { if (!header.current.contains(e.target)) setOpen(false) }
    document.addEventListener('keydown', dismiss)
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    return () => {
      document.removeEventListener('keydown', dismiss)
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
    }
  }, [open])
  return <header className="site-header" ref={header}>
    <div className="shell header-inner">
      <Wordmark />
      <button ref={menuButton} className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="primary-nav" onClick={() => setOpen(!open)}>
        <span aria-hidden="true">{open ? '×' : '☰'}</span>
      </button>
      <nav className={`primary-nav ${open ? 'is-open' : ''}`} id="primary-nav" aria-label="Main navigation">
        {navigation.map(({ label, id }) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => { setOpen(false); setActive(id) }}>{label}</a>)}
      </nav>
      <BookButton compact onBook={() => { setOpen(false); onBook() }}>Book a ritual</BookButton>
    </div>
  </header>
}

export function EditorialHero({ onBook }) {
  return <section id="home" className="shell hero" aria-labelledby="headline">
    <div className="hero-copy">
      <div className="eyebrow hero-label"><span className="issue-tag">Vol. 01</span><span className="label-rule" />The crown series</div>
      <h1 id="headline"><span>FIX YOUR</span>{' '}<span className="crown-line">CROWN<CrownMark /></span></h1>
      <p className="hero-intro">Rooted in texture. Made for you. An independent hair studio celebrating the art of the crown.</p>
      <BookButton onBook={onBook} />
    </div>
    <div className="portrait-layout">
      <div className="portrait-frame">
        <img className="main-portrait" src={plates[0].src} width={plates[0].width} height={plates[0].height} alt={plates[0].alt} fetchPriority="high" />
        <span className="plate-tag eyebrow">Fig. 01</span>
        <span className="frame-tick top" aria-hidden="true" /><span className="frame-tick bottom" aria-hidden="true" />
      </div>
      <span className="vertical-note eyebrow" aria-hidden="true">MBS — Portrait archive</span>
      <figure className="inset-print">
        <span className="print-tape" aria-hidden="true" />
        <img src={plates[1].src} width={plates[1].width} height={plates[1].height} alt={plates[1].alt} />
        <figcaption className="eyebrow"><span>Fig. 02</span><span>Detail</span></figcaption>
      </figure>
      <div className="portrait-credit eyebrow"><span className="barcode" aria-hidden="true" /> MBS / 001</div>
    </div>
    <div className="hero-folio eyebrow"><a href="#services"><span aria-hidden="true">↓</span> Explore the studio</a><span>Editorial series <i>/</i> No. 001</span></div>
  </section>
}

export function StudioBand() {
  return <div className="studio-band" aria-hidden="true"><div className="band-inner">
    {['Crown culture', 'Texture first', 'Hair artistry', 'Made by Sydnee'].map(label => <span key={label}><Spark />{label}</span>)}
  </div></div>
}

export function SectionIntro({ label, title, copy, id }) {
  return <div className="section-intro">
    <p className="eyebrow section-label"><b aria-hidden="true" />{label}</p>
    <h2 id={id}>{title}</h2>
    {copy && <p className="body-copy">{copy}</p>}
  </div>
}

export function ServiceCard({ title, summary, metadata, onBook, cta = 'Inquire', number }) {
  return <article className="service-card">
    <span className="eyebrow">/{number}</span>
    <div><h3>{title}</h3>{summary && <p className="body-copy">{summary}</p>}
      {metadata?.length > 0 && <ul className="metadata">{metadata.map(text => <li key={text}>{text}</li>)}</ul>}
    </div>
    <button className="text-link" onClick={onBook}>{cta}<Arrow /></button>
  </article>
}

export function GalleryItem({ item, index }) {
  return <figure className="gallery-item">
    <img src={item.src} width={item.width} height={item.height} loading="lazy" decoding="async" alt={item.alt} />
    <figcaption><span className="eyebrow">Fig. 0{index + 1}{item.category && ` / ${item.category}`}</span><h3>{item.title}</h3></figcaption>
  </figure>
}

export function GalleryGrid({ items }) {
  return <div className="gallery-grid">{items.map((item, index) => <GalleryItem key={item.src} item={item} index={index} />)}</div>
}

export function EditorialQuote({ quote }) {
  return quote?.approved && quote.text ? <figure className="editorial-quote"><blockquote>{quote.text}</blockquote>{quote.attribution && <figcaption>{quote.attribution}</figcaption>}</figure> : null
}

export function BookingCTA({ onBook }) {
  return <section className="booking-block shell" aria-labelledby="book-title">
    <div><p className="eyebrow">Booking / Inquiries</p><h2 id="book-title">Your next ritual.</h2></div>
    <BookButton onBook={onBook} />
  </section>
}

export function SiteFooter() {
  return <footer className="site-footer"><div className="shell footer-inner">
    <Wordmark />
    <nav aria-label="Footer navigation">{navigation.map(link => <a key={link.id} href={`#${link.id}`}>{link.label}</a>)}</nav>
    {studio.socialLinks.length > 0 && <nav aria-label="Social profiles">{studio.socialLinks.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}</nav>}
    <nav aria-label="Legal">{studio.legalLinks.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}</nav>
    <p id="privacy" className="privacy-note">Inquiry privacy: your name, email, and message are saved by the studio to respond to your request. Please leave sensitive personal details out of your inquiry.</p>
  </div></footer>
}
