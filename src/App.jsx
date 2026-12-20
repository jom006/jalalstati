import { Fragment, useEffect, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Globe2,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react';

const playStoreUrl = 'https://play.google.com/store/apps/details?id=com.jaybi.app&hl=fr';
const bEntertainedUrl = 'https://bentertained.dk/';
const email = 'contact@jalalstati.com';
const internationalPhone = '+212611503550';
const displayPhone = '+212 611 503 550';

const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#projects', label: 'Projects' },
  { href: '#websites', label: 'Websites' },
  { href: '#footprint', label: 'Footprint' },
];

const proofPoints = [
  { title: 'Jaybi on Google Play', detail: 'Android finance app · 100+ downloads' },
  { title: 'B Entertained', detail: '180+ venues · 5,000+ happy customers' },
  { title: '7+ Artist Websites', detail: 'Danish booking & showcase platforms' },
  { title: 'Since 2010', detail: 'PHP, Laravel, React & React Native' },
];

const jaybiScreenshots = [
  {
    src: '/assets/jaybi-screen-1.jpg',
    alt: 'Jaybi Android app spending overview screenshot',
  },
  {
    src: '/assets/jaybi-screen-2.jpg',
    alt: 'Jaybi Android app budget management screenshot',
  },
  {
    src: '/assets/jaybi-screen-3.jpg',
    alt: 'Jaybi Android app reporting screenshot',
  },
  {
    src: '/assets/jaybi-screen-4.jpg',
    alt: 'Jaybi Android app transaction screenshot',
  },
  {
    src: '/assets/jaybi-screen-5.jpg',
    alt: 'Jaybi Android app category management screenshot',
  },
  {
    src: '/assets/jaybi-screen-6.jpg',
    alt: 'Jaybi Android app expense entry screenshot',
  },
  {
    src: '/assets/jaybi-screen-7.jpg',
    alt: 'Jaybi Android app settings screenshot',
  },
];

const services = [
  {
    num: '01',
    title: 'PHP and Laravel platforms',
    text: 'Business applications, admin workflows, booking logic, API integrations and secure data handling.',
  },
  {
    num: '02',
    title: 'React web interfaces',
    text: 'Responsive dashboards and corporate websites with focused user journeys and maintainable components.',
  },
  {
    num: '03',
    title: 'React Native mobile apps',
    text: 'Android-first mobile experiences with practical features, local storage flows and store-ready presentation.',
  },
  {
    num: '04',
    title: 'Operational systems',
    text: 'Database-backed tools, reporting views and finance-aware workflows shaped by real business constraints.',
  },
];

const stackGroups = [
  {
    title: 'Backend',
    items: ['PHP', 'Laravel', 'MySQL', 'REST APIs', 'Secure input handling'],
  },
  {
    title: 'Frontend',
    items: ['React', 'Vite', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    title: 'Mobile',
    items: ['React Native', 'Android apps', 'Local-first UX', 'Play Store publishing'],
  },
  {
    title: 'Delivery',
    items: ['GitHub', 'Hosting setup', 'Performance checks', 'Public launch support'],
  },
];

const projects = [
  {
    meta: ['Android finance app', 'Developer: STATI Jalal', '100+ downloads', 'PEGI 3', 'Updated May 10, 2026'],
    title: 'Jaybi',
    description:
      'A simple and intuitive finance app for tracking daily expenses, understanding spending habits and managing money with less friction.',
    href: playStoreUrl,
    ctaLabel: 'Open on Google Play',
  },
  {
    meta: ['Web platform', '180+ venues', '100+ artists', '5,000+ happy customers'],
    title: 'B Entertained',
    description:
      'A Danish booking and production website for artists, venues and live entertainment, built around discovery, trust and conversion.',
    href: bEntertainedUrl,
    ctaLabel: 'Visit website',
  },
];

const builtWebsites = [
  {
    title: 'Peter Werner',
    subtitle: 'Performer showcase and direct event booking website designed for clarity, credibility and fast inquiries.',
    href: 'https://peterwerner.dk/',
    image: '/assets/website-peterwerner.jpg',
  },
  {
    title: 'Oliver Stanescu',
    href: 'https://oliverstanescu.dk/',
    image: '/assets/website-oliverstanescu.jpg',
  },
  {
    title: '1000 Stemmer',
    href: 'https://1000stemmer.dk/',
    image: '/assets/website-1000stemmer.jpg',
  },
  {
    title: 'Anne Bakland',
    href: 'https://annebakland.dk/',
    image: '/assets/website-annebakland.jpg',
  },
  {
    title: 'Niels Nielsen',
    href: 'https://nielsnielsens.dk/',
    image: '/assets/website-nielsnielsens.jpg',
  },
  {
    title: 'Jonathan Christensen',
    href: 'https://jonathanchristensen.dk/',
    image: '/assets/website-jonathan-christensen.jpg',
  },
  {
    title: 'Anders Wortmann',
    href: 'https://anderswortmann.dk/',
    image: '/assets/website-anderswortmann.jpg',
  },
];

const footprint = [
  {
    year: '2010 onwards',
    title: 'Independent webmaster and developer footprint',
    text: 'Public profile data references long-running freelance webmaster work, PHP, JavaScript, CSS, MySQL and web development skills.',
    href: 'https://contactout.com/jalal-stati-56156',
  },
  {
    year: '2010',
    title: 'French and Arabic JavaScript teaching content',
    text: 'Early public tutorial material introduced JavaScript for people learning web development, with contact links tied to the jom006 identity.',
    href: 'https://www.automation-sense.com/videos/tutoriels-technologies/1-cours-tutoriels-javascript-1.html',
  },
  {
    year: '2010',
    title: 'PHP community support',
    text: 'Answered PHP date-handling questions in public developer forums under the jom006 profile.',
    href: 'https://forums.commentcamarche.net/forum/affich-18355078-php-recuperer-le-jour-d-une-date-specifique',
  },
  {
    year: '2025',
    title: 'AI automation community activity',
    text: 'Shared practical guidance in an Arabic AI and automation community, including Moroccan Darija voice-agent observations.',
    href: 'https://www.skool.com/arabic-ai-agents-academy/knowledge-sharing-for-the-dental-clinic-challenge-1-2',
  },
  {
    year: 'Legacy',
    title: 'jom006 public media presence',
    text: 'The jom006 handle has a long-running public media footprint, including programming and development listed as a hobby.',
    href: 'https://www.dailymotion.com/user/jom006',
  },
];

const sourceLinks = [
  ['Google Play', playStoreUrl],
  ['B Entertained', bEntertainedUrl],
  ['ContactOut profile', 'https://contactout.com/jalal-stati-56156'],
  [
    'Automation Sense tutorial',
    'https://www.automation-sense.com/videos/tutoriels-technologies/1-cours-tutoriels-javascript-1.html',
  ],
  [
    'CommentCaMarche PHP answer',
    'https://forums.commentcamarche.net/forum/affich-18355078-php-recuperer-le-jour-d-une-date-specifique',
  ],
  ['Skool AI post', 'https://www.skool.com/arabic-ai-agents-academy/knowledge-sharing-for-the-dental-clinic-challenge-1-2'],
  ['Dailymotion jom006', 'https://www.dailymotion.com/user/jom006'],
];

const personalLinks = [
  {
    label: 'LinkedIn',
    handle: 'linkedin.com/in/jom0006',
    href: 'https://www.linkedin.com/in/jom0006/',
    mark: 'in',
  },
  {
    label: 'Upwork',
    handle: 'upwork.com/freelancers/jalalstati',
    href: 'https://upwork.com/freelancers/jalalstati',
    mark: 'UP',
  },
  {
    label: 'Facebook',
    handle: 'facebook.com/jom006',
    href: 'https://www.facebook.com/jom006',
    mark: 'f',
  },
  {
    label: 'YouTube',
    handle: 'youtube.com/@JalalS',
    href: 'https://www.youtube.com/@JalalS',
    mark: 'YT',
  },
  {
    label: 'GitHub',
    handle: 'github.com/jom006',
    href: 'https://github.com/jom006',
    mark: 'GH',
  },
  {
    label: 'X',
    handle: 'x.com/jom006',
    href: 'https://x.com/jom006',
    mark: 'X',
  },
];

function MetaLine({ items }) {
  return (
    <div className="meta-line">
      {items.map((item, idx) => (
        <Fragment key={item}>
          {idx > 0 && (
            <span className="meta-sep" aria-hidden="true">
              ·
            </span>
          )}
          <span>{item}</span>
        </Fragment>
      ))}
    </div>
  );
}

function ExternalLink({ href, children, className = 'inline-link' }) {
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      <span>{children}</span>
      <ArrowUpRight size={16} aria-hidden="true" />
    </a>
  );
}

function JaybiCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeScreen = jaybiScreenshots[activeIndex];

  const showPrevious = () => {
    setActiveIndex((currentIndex) =>
      currentIndex === 0 ? jaybiScreenshots.length - 1 : currentIndex - 1,
    );
  };

  const showNext = () => {
    setActiveIndex((currentIndex) =>
      currentIndex === jaybiScreenshots.length - 1 ? 0 : currentIndex + 1,
    );
  };

  return (
    <div className="jaybi-carousel" aria-label="Jaybi app screenshots carousel">
      <div className="carousel-stage">
        <button
          className="carousel-arrow previous"
          type="button"
          onClick={showPrevious}
          aria-label="Previous Jaybi screenshot"
        >
          <ChevronLeft size={20} aria-hidden="true" />
        </button>
        <div className="carousel-phone">
          <img src={activeScreen.src} alt={activeScreen.alt} />
        </div>
        <button
          className="carousel-arrow next"
          type="button"
          onClick={showNext}
          aria-label="Next Jaybi screenshot"
        >
          <ChevronRight size={20} aria-hidden="true" />
        </button>
        <span className="carousel-count" aria-live="polite">
          {String(activeIndex + 1).padStart(2, '0')} / {String(jaybiScreenshots.length).padStart(2, '0')}
        </span>
      </div>

      <div className="carousel-thumbnails" aria-label="Choose Jaybi screenshot">
        {jaybiScreenshots.map((screen, index) => (
          <button
            className="carousel-thumb"
            type="button"
            key={screen.src}
            onClick={() => setActiveIndex(index)}
            aria-current={index === activeIndex ? 'true' : undefined}
            aria-label={`Show Jaybi screenshot ${index + 1}`}
          >
            <img src={screen.src} alt="" loading="lazy" aria-hidden="true" />
          </button>
        ))}
      </div>
    </div>
  );
}

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const featuredWebsite = builtWebsites[0];
  const gridWebsites = builtWebsites.slice(1);
  const activeWebsite = lightboxIndex !== null ? builtWebsites[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev === 0 ? builtWebsites.length - 1 : prev - 1));
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === builtWebsites.length - 1 ? 0 : prev + 1));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  return (
    <div id="top">
      <header className="site-header" aria-label="Primary navigation">
        <div className="header-inner">
          <a className="brand" href="#top" aria-label="Jalal Stati home">
            <span className="brand-mark" aria-hidden="true">
              JS
            </span>
            <span>Jalal Stati</span>
          </a>

          <nav className="site-nav">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a className="header-cta" href="#contact">
              Get in touch
            </a>
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>

        <nav id="mobile-nav-drawer" className={`mobile-nav ${mobileMenuOpen ? 'open' : ''}`} aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMobileMenuOpen(false)}>
              {link.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setMobileMenuOpen(false)}>
            Contact
          </a>
        </nav>
      </header>

      <main>
        <section className="hero-band">
          <div className="container">
            <div className="hero-grid">
              <div className="hero-copy">
                <div className="hero-author">
                  <img className="hero-avatar" src="/assets/jalal-stati-headshot.jpeg" alt="Jalal Stati portrait" />
                  <div className="hero-author-meta">
                    <span className="hero-author-name">Jalal Stati</span>
                    <span className="hero-author-role">Full-Stack Web &amp; Mobile Developer</span>
                  </div>
                </div>

                <p className="kicker">PHP, Laravel, React and React Native</p>
                <h1>Corporate web and mobile software built around practical business outcomes.</h1>
                <p className="hero-lead">
                  I build reliable web platforms, operational tools and Android applications, combining backend delivery
                  with clean React interfaces and mobile-first thinking.
                </p>

                <div className="hero-actions" aria-label="Primary actions">
                  <a className="btn-primary" href={`mailto:${email}`}>
                    <Mail size={18} aria-hidden="true" />
                    <span>Email Jalal</span>
                  </a>
                  <a className="btn-secondary" href="#projects">
                    <span>View selected work</span>
                  </a>
                </div>

                <MetaLine items={['Business systems', 'Android apps', 'Finance-aware workflows']} />
              </div>

              <div className="hero-visual" aria-label="Jaybi app preview">
                <div className="hero-stage">
                  <div className="phone-frame">
                    <img src="/assets/jaybi-screen-1.jpg" alt="Jaybi Android app interface preview" />
                  </div>
                </div>
              </div>
            </div>

            <div className="proof-bar" aria-label="Portfolio highlights">
              {proofPoints.map((item) => (
                <div className="proof-item" key={item.title}>
                  <strong>{item.title}</strong>
                  <span>{item.detail}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="capabilities-band section-band">
          <div className="container">
            <div className="capabilities-intro">
              <div>
                <p className="kicker">Profile &amp; Capabilities</p>
                <h2>Developer with a practical finance and operations mindset.</h2>
              </div>
              <p>
                My public footprint connects software delivery with finance, accounting, teaching and community support.
                That combination is useful for companies that need software to fit how real teams, customers and
                back-office processes actually work.
              </p>
            </div>

            <div className="services-editorial">
              {services.map((service) => (
                <article className="service-row" key={service.num}>
                  <span className="service-num">{service.num}</span>
                  <div>
                    <h3>{service.title}</h3>
                    <p>{service.text}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="stack-matrix">
              <div className="stack-header">
                <h3>Technology Stack</h3>
                <span>Maintainable tooling across backend, web, mobile and launch</span>
              </div>
              <div className="stack-columns">
                {stackGroups.map((group) => (
                  <div className="stack-col" key={group.title}>
                    <h4>{group.title}</h4>
                    <ul>
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="projects-band section-band">
          <div className="container">
            <div className="section-heading">
              <p className="kicker">Featured Work</p>
              <h2>Selected public projects and product proof.</h2>
            </div>

            <article className="featured-jaybi">
              <div className="project-copy">
                <MetaLine items={projects[0].meta} />
                <h3>{projects[0].title}</h3>
                <p>{projects[0].description}</p>
                <ExternalLink href={projects[0].href} className="btn-primary">
                  {projects[0].ctaLabel}
                </ExternalLink>
              </div>
              <JaybiCarousel />
            </article>

            <article className="project-secondary">
              <div className="project-copy">
                <MetaLine items={projects[1].meta} />
                <h3>{projects[1].title}</h3>
                <p>{projects[1].description}</p>
              </div>
              <ExternalLink href={projects[1].href} className="btn-secondary">
                {projects[1].ctaLabel}
              </ExternalLink>
            </article>
          </div>
        </section>

        <section id="websites" className="websites-band section-band">
          <div className="container">
            <div className="section-heading">
              <p className="kicker">Selected Websites</p>
              <h2>Danish artist and entertainment websites I made.</h2>
              <p>
                I created these public websites for performers and entertainment brands, combining visual presentation,
                event discovery and booking-focused user journeys. Click any preview to inspect full-size.
              </p>
            </div>

            <article className="website-featured">
              <div className="website-featured-media">
                <button
                  type="button"
                  className="website-thumb-btn"
                  onClick={() => setLightboxIndex(0)}
                  aria-label={`Inspect ${featuredWebsite.title} website screenshot`}
                >
                  <img src={featuredWebsite.image} alt={`${featuredWebsite.title} website screenshot`} loading="lazy" />
                </button>
              </div>
              <div className="website-featured-info">
                <MetaLine items={['Featured website', 'Entertainment & booking']} />
                <h3>{featuredWebsite.title}</h3>
                <p>{featuredWebsite.subtitle}</p>
                <ExternalLink href={featuredWebsite.href} className="btn-secondary">
                  Visit website
                </ExternalLink>
              </div>
            </article>

            <div className="website-grid">
              {gridWebsites.map((site, index) => (
                <article className="website-card" key={site.title}>
                  <button
                    type="button"
                    className="website-thumb-btn"
                    onClick={() => setLightboxIndex(index + 1)}
                    aria-label={`Inspect ${site.title} website screenshot`}
                  >
                    <img src={site.image} alt={`${site.title} website screenshot`} loading="lazy" />
                  </button>
                  <div className="website-card-body">
                    <h3>{site.title}</h3>
                    <ExternalLink href={site.href}>Visit</ExternalLink>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="footprint" className="footprint-band section-band">
          <div className="container">
            <div className="section-heading">
              <p className="kicker">Public Footprint</p>
              <h2>Long-running technical activity across web, education and automation.</h2>
            </div>

            <div className="timeline-list">
              {footprint.map((item) => (
                <article className="timeline-row" key={`${item.year}-${item.title}`}>
                  <span className="timeline-year">{item.year}</span>
                  <div className="timeline-body">
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                    <ExternalLink href={item.href}>View source</ExternalLink>
                  </div>
                </article>
              ))}
            </div>

            <div className="references-strip" aria-label="Public source references">
              <span className="references-label">
                <ShieldCheck size={18} aria-hidden="true" />
                <span>Public references:</span>
              </span>
              {sourceLinks.map(([label, href]) => (
                <ExternalLink key={href} href={href}>
                  {label}
                </ExternalLink>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="contact-band section-band">
          <div className="container">
            <div className="contact-grid">
              <div>
                <p className="kicker">Contact</p>
                <h2>Available for web platforms, mobile apps and business tooling.</h2>
                <p className="contact-lead">
                  Send a short brief with your goals, current stack and timeline. I can help with implementation,
                  rebuilds, maintenance and technical product delivery.
                </p>
              </div>

              <div className="contact-methods" aria-label="Contact methods">
                <a className="contact-method-card" href={`mailto:${email}`}>
                  <div className="contact-method-left">
                    <Mail size={20} aria-hidden="true" />
                    <div className="contact-method-text">
                      <strong>{email}</strong>
                      <span>Direct email inquiry</span>
                    </div>
                  </div>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>

                <a className="contact-method-card" href={`tel:${internationalPhone}`}>
                  <div className="contact-method-left">
                    <Phone size={20} aria-hidden="true" />
                    <div className="contact-method-text">
                      <strong>{displayPhone}</strong>
                      <span>Phone call</span>
                    </div>
                  </div>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>

                <a
                  className="contact-method-card"
                  href="https://wa.me/212611503550"
                  target="_blank"
                  rel="noreferrer"
                >
                  <div className="contact-method-left">
                    <MessageCircle size={20} aria-hidden="true" />
                    <div className="contact-method-text">
                      <strong>WhatsApp 0611503550</strong>
                      <span>Quick message</span>
                    </div>
                  </div>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="social-section" aria-label="Professional profiles and public channels">
              <p className="social-heading">Professional profiles and public channels</p>
              <div className="social-row">
                {personalLinks.map((link) => (
                  <a className="social-tile" href={link.href} target="_blank" rel="noreferrer" key={link.href}>
                    <div className="social-tile-left">
                      <span className="social-mark" aria-hidden="true">
                        {link.mark}
                      </span>
                      <div className="social-meta">
                        <strong>{link.label}</strong>
                        <span>{link.handle}</span>
                      </div>
                    </div>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <strong>Jalal Stati</strong>
            <span>PHP, Laravel, React and React Native developer</span>
          </div>
          <div className="footer-meta">
            <span>
              <MapPin size={15} aria-hidden="true" />
              Morocco, serving remote clients
            </span>
            <span>
              <Globe2 size={15} aria-hidden="true" />
              Portfolio site · 2026
            </span>
          </div>
        </div>
      </footer>

      {activeWebsite && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeWebsite.title} website preview`}
          onClick={() => setLightboxIndex(null)}
        >
          <div className="lightbox-dialog" onClick={(event) => event.stopPropagation()}>
            <div className="lightbox-header">
              <div className="lightbox-title">
                <strong>{activeWebsite.title}</strong>
                <span>
                  {String(lightboxIndex + 1).padStart(2, '0')} / {String(builtWebsites.length).padStart(2, '0')}
                </span>
              </div>
              <div className="lightbox-controls">
                <button
                  type="button"
                  className="lightbox-icon-btn"
                  onClick={() =>
                    setLightboxIndex((prev) => (prev === 0 ? builtWebsites.length - 1 : prev - 1))
                  }
                  aria-label="Previous website"
                >
                  <ChevronLeft size={18} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="lightbox-icon-btn"
                  onClick={() =>
                    setLightboxIndex((prev) => (prev === builtWebsites.length - 1 ? 0 : prev + 1))
                  }
                  aria-label="Next website"
                >
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
                <a className="lightbox-visit" href={activeWebsite.href} target="_blank" rel="noreferrer">
                  <span>Visit website</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  className="lightbox-icon-btn"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close preview"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>
            </div>
            <div className="lightbox-media">
              <img src={activeWebsite.image} alt={`${activeWebsite.title} full website screenshot`} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
