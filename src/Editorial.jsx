import Image from 'next/image'
import Link from 'next/link'
import { navigation, heroPhotos, studio } from './content.js'
import { Arrow, CrownMark, Spark } from './Marks.jsx'

export function Wordmark() {
  return <Link className="wordmark" href="/" aria-label="Madebysydnee home">MADEBYSYDNEE<sup aria-hidden="true">™</sup></Link>
}

export function BookButton({ label = 'BOOK YOUR RITUAL', compact = false, current = false } = {}) {
  return <Link href="/book" className={`book-button ${compact ? 'compact' : ''}`} aria-current={current ? 'page' : undefined}>
    {label}<Arrow />
  </Link>
}

export function EditorialHero() {
  return <section id="home" className="shell hero" aria-labelledby="headline">
    <div className="hero-copy">
      <div className="eyebrow hero-label"><span className="issue-tag">Vol. 01</span><span className="label-rule" />The crown series</div>
      <h1 id="headline"><span>FIX YOUR</span>{' '}<span className="crown-line">CROWN<CrownMark /></span></h1>
      <p className="hero-intro">Hands in rooted in culture. An independent hair studio celebrating the art of the crown. Styled for you.</p>
      <BookButton label="BOOK YOUR STYLE" />
    </div>
    <div className="portrait-layout">
      <div className="portrait-frame">
        <Image className="main-portrait" {...photoProps(heroPhotos[0])} sizes="(max-width: 700px) 75vw, 40vw" priority />
        <span className="plate-tag eyebrow">Fig. 01</span>
        <span className="frame-tick top" aria-hidden="true" /><span className="frame-tick bottom" aria-hidden="true" />
      </div>
      <span className="vertical-note eyebrow" aria-hidden="true">MBS — Portrait archive</span>
      <figure className="inset-print">
        <span className="print-tape" aria-hidden="true" />
        <Image {...photoProps(heroPhotos[1])} sizes="(max-width: 700px) 28vw, 15vw" />
        <figcaption className="eyebrow"><span>Fig. 02</span><span>Detail</span></figcaption>
      </figure>
      <div className="portrait-credit eyebrow"><span className="barcode" aria-hidden="true" /> MBS / 001</div>
    </div>
    <div className="hero-folio eyebrow"><Link href="/about"><span aria-hidden="true">↗</span> Explore the studio</Link><span>Editorial series <i>/</i> No. 001</span></div>
  </section>
}

export function StudioBand() {
  return <div className="studio-band" aria-hidden="true"><div className="band-inner">
    {['Crown culture', 'Texture first', 'Hair artistry', 'Made by Sydnee'].map(label => <span key={label}><Spark />{label}</span>)}
  </div></div>
}

export function PageIntro({ label, title, copy = '' }) {
  return <div className="section-intro">
    <p className="eyebrow section-label"><b aria-hidden="true" />{label}</p>
    <h1>{title}</h1>
    {copy && <p className="body-copy">{copy}</p>}
  </div>
}

/** @param {{title: string, summary?: string, metadata?: string[], href?: string, cta?: string, number: string}} props */
export function ServiceCard({ title, summary = '', metadata = [], href = '/book', cta = 'Book your ritual', number }) {
  return <article className="service-card">
    <span className="eyebrow">/{number}</span>
    <div><h2>{title}</h2>{summary && <p className="body-copy">{summary}</p>}
      {metadata?.length > 0 && <ul className="metadata">{metadata.map(text => <li key={text}>{text}</li>)}</ul>}
    </div>
    <Link className="text-link" href={href}>{cta}<Arrow /></Link>
  </article>
}

function photoProps({ src, width, height, alt }) {
  return { src, width, height, alt }
}

function GalleryItem({ item, index }) {
  return <figure className="gallery-item">
    <Image {...photoProps(item)} sizes="(max-width: 700px) 50vw, 55vw" />
    <figcaption><span className="eyebrow">Fig. {String(index + 1).padStart(2, '0')}{item.category && ` / ${item.category}`}</span><h2>{item.title}</h2></figcaption>
  </figure>
}

export function GalleryGrid({ items }) {
  return <div className="gallery-grid">{items.map((item, index) => <GalleryItem key={item.src} item={item} index={index} />)}</div>
}

export function EditorialQuote({ quote }) {
  return quote?.approved && quote.text ? <figure className="editorial-quote"><blockquote>{quote.text}</blockquote>{quote.attribution && <figcaption>{quote.attribution}</figcaption>}</figure> : null
}

export function BookingCTA() {
  return <section className="booking-block shell" aria-labelledby="book-title">
    <div><p className="eyebrow">Booking / Inquiries</p><h2 id="book-title">YOUR NEXT STYLE</h2></div>
    <BookButton label="BOOK YOUR STYLE" />
  </section>
}

export function SiteFooter() {
  return <footer className="site-footer"><div className="shell footer-inner">
    <Wordmark />
    <nav aria-label="Footer navigation">{[...navigation, { label: 'Book', href: '/book' }, { label: 'Contact', href: '/contact' }].map(link => <Link key={link.href} href={link.href}>{link.label}</Link>)}</nav>
    {studio.socialLinks.length > 0 && <nav aria-label="Social profiles">{studio.socialLinks.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}</nav>}
    <nav aria-label="Legal">{studio.legalLinks.map(link => <Link key={link.href} href={link.href}>{link.label}</Link>)}</nav>
    <small className="w-full">© 2026 Nichwrites</small>
  </div></footer>
}
