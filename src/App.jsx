import { useEffect, useState } from 'react'
import content from './content.js'
import './App.css'
import Waitlist from './components/Waitlist.jsx'

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <p className="section-description">{description}</p>
    </div>
  )
}

function App() {
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#home" aria-label={content.brand.name}>
            <span className="brand-mark" aria-hidden="true">
              {content.brand.name}
            </span>
            <span className="brand-tagline">{content.brand.tagline}</span>
          </a>
          <nav className="main-nav" aria-label={content.accessibility.navigation}>
            {content.navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <button
            aria-label={
              theme === 'light'
                ? content.theme.switchToDark
                : content.theme.switchToLight
            }
            aria-pressed={theme === 'dark'}
            className="theme-toggle"
            onClick={() => setTheme((current) => (current === 'light' ? 'dark' : 'light'))}
            title={
              theme === 'light'
                ? content.theme.switchToDark
                : content.theme.switchToLight
            }
            type="button"
          >
            <span aria-hidden="true">
              {theme === 'light' ? content.theme.darkIcon : content.theme.lightIcon}
            </span>
          </button>
          <a className="header-action" href="#how-it-works">
            {content.launch.action}
          </a>
        </div>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="eyebrow">{content.hero.eyebrow}</p>
              <h1>{content.hero.title}</h1>
              <p className="hero-description">{content.hero.description}</p>
              <a className="button button-primary" href="#waitlist">
                {content.hero.action}
                <span aria-hidden="true">→</span>
              </a>
            </div>
            <div className="hero-art" aria-label={content.hero.visual.label}>
              <div className="hero-orbit orbit-one" />
              <div className="hero-orbit orbit-two" />
              <div className="floating-note">
                <span className="note-icon" aria-hidden="true">✦</span>
                {content.hero.visual.badge}
              </div>
              <div className="grocery-bag" aria-hidden="true">
                <div className="bag-handle" />
                <div className="bag-body">
                  <span className="bag-produce produce-one" />
                  <span className="bag-produce produce-two" />
                  <span className="bag-produce produce-three" />
                  <span className="bag-logo">{content.brand.name}</span>
                </div>
              </div>
              <div className="share-card">
                <span className="share-card-icon" aria-hidden="true">✓</span>
                <span>{content.hero.visual.share}</span>
                <strong>{content.hero.visual.quantity}</strong>
              </div>
              <div className="visual-caption">
                <span>{content.hero.visual.label}</span>
                <strong>{content.hero.visual.product}</strong>
              </div>
            </div>
          </div>
          <a
            className="scroll-cue"
            href="#problems"
            aria-label={content.accessibility.nextSection}
          >
            <span />
          </a>
        </section>

        <section className="content-section problems-section" id={content.problems.id}>
          <div className="content-container">
            <SectionHeading
              eyebrow={content.problems.eyebrow}
              title={content.problems.title}
              description={content.problems.description}
            />
            <div className="card-grid problem-grid">
              {content.problems.cards.map((card, index) => (
                <article className="info-card problem-card" key={card.title}>
                  <div className={`card-icon problem-icon problem-icon-${index + 1}`} aria-hidden="true">
                    {card.icon}
                  </div>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section steps-section" id={content.howItWorks.id}>
          <div className="content-container">
            <SectionHeading
              eyebrow={content.howItWorks.eyebrow}
              title={content.howItWorks.title}
              description={content.howItWorks.description}
            />
            <div className="steps-grid">
              {content.howItWorks.steps.map((step) => (
                <article className="step-card" key={step.number}>
                  <div className="step-topline">
                    <span className="step-number">{step.number}</span>
                    <span className="step-icon" aria-hidden="true">{step.icon}</span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section faq-section" id={content.faq.id}>
          <div className="content-container">
            <SectionHeading
              eyebrow={content.faq.eyebrow}
              title={content.faq.title}
              description={content.faq.description}
            />
            <div className="faq-list">
              {content.faq.items.map((item) => (
                <details className="faq-item" key={item.question}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <Waitlist />

        <section className="content-section benefits-section" id={content.benefits.id}>
          <div className="content-container">
            <SectionHeading
              eyebrow={content.benefits.eyebrow}
              title={content.benefits.title}
              description={content.benefits.description}
            />
            <div className="card-grid benefit-grid">
              {content.benefits.cards.map((card, index) => (
                <article className="info-card benefit-card" key={card.title}>
                  <div className={`card-icon benefit-icon benefit-icon-${index + 1}`} aria-hidden="true">
                    {card.icon}
                  </div>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="launch-section" id={content.launch.id}>
          <div className="launch-inner">
            <div className="launch-copy">
              <p className="eyebrow">{content.launch.eyebrow}</p>
              <h2>{content.launch.title}</h2>
              <p>{content.launch.description}</p>
              <span className="launch-note">
                <span className="launch-dot" aria-hidden="true" />
                {content.launch.note}
              </span>
            </div>
            <a className="button button-light" href="#home">
              {content.launch.action}
              <span aria-hidden="true">↑</span>
            </a>
            <div className="launch-decoration" aria-hidden="true">반띵</div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <a className="footer-brand" href="#home">{content.brand.name}</a>
          <p>{content.footer.description}</p>
          <small>{content.footer.copyright}</small>
        </div>
      </footer>
    </>
  )
}

export default App
