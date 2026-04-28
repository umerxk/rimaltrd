import { useState } from 'react'
import { Link, NavLink, Route, Routes } from 'react-router-dom'
import './App.css'

function InlineIcon({ path }) {
  return (
    <svg className="inline-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={path} />
    </svg>
  )
}

const featuredBrands = [
  {
    name: 'Liebherr',
    location: 'Bulle, Switzerland',
    focus: 'Earthmoving and cranes',
    employees: '50,000+',
    founded: '1949',
    domain: 'liebherr.com',
  },
  {
    name: 'CIFA',
    location: 'Senago, Italy',
    focus: 'Concrete pumps and mixers',
    employees: '501-1000',
    founded: '1928',
    domain: 'cifa.com',
  },
  {
    name: 'ZOOMLION',
    location: 'Changsha, China',
    focus: 'Tower cranes and smart fleets',
    employees: '10,000+',
    founded: '1992',
    domain: 'zoomlion.com',
  },
  {
    name: 'SANY',
    location: 'Beijing, China',
    focus: 'Excavators and heavy loaders',
    employees: '10,000+',
    founded: '1989',
    domain: 'sany.com',
  },
  {
    name: 'XCMG',
    location: 'Xuzhou, China',
    focus: 'Road machinery and mining',
    employees: '10,000+',
    founded: '1943',
    domain: 'xcmg.com',
  },
  {
    name: 'SCAI S.p.A.',
    location: 'Italy',
    focus: 'Hydraulic systems and motion',
    employees: '251-500',
    founded: '1945',
    domain: 'scaispa.com',
  },
  {
    name: 'Berco',
    location: 'Copparo, Italy',
    focus: 'Undercarriage and tracked components',
    employees: '1001-5000',
    founded: '1920',
    domain: 'berco.thyssenkrupp.com',
  },
  {
    name: 'Casagrande',
    location: 'Fontanafredda, Italy',
    focus: 'Drilling rigs and foundation equipment',
    employees: '251-500',
    founded: '1963',
    domain: 'casagrandegroup.com',
  },
  {
    name: 'Ceer Res Omnia',
    location: 'Imola, Italy',
    focus: 'Crane structures and steel works',
    employees: '251-500',
    founded: '—',
    domain: 'ceer.it',
  },
  {
    name: 'Promove Demolition Equipment',
    location: 'Molfetta, Italy',
    focus: 'Hydraulic breakers and demolition tools',
    employees: '11-50',
    founded: '1989',
    domain: 'promove.it',
  },
  {
    name: 'Trime Italy Srl',
    location: 'Cassinetta di Lugagnano, Italy',
    focus: 'Lighting towers and generators',
    employees: '51-100',
    founded: '—',
    domain: 'trime.com',
  },
  {
    name: 'Terex',
    location: 'Norwalk, USA',
    focus: 'Mobile cranes and aerial platforms',
    employees: '10,000+',
    founded: '1933',
    domain: 'terex.com',
  },
  {
    name: 'Tadano',
    location: 'Takamatsu, Japan',
    focus: 'All-terrain and rough-terrain cranes',
    employees: '5,000+',
    founded: '1948',
    domain: 'tadano.com',
  },
  {
    name: 'Soilmec',
    location: 'Cesena, Italy',
    focus: 'Ground engineering and foundation equipment',
    employees: '1001-5000',
    founded: '1969',
    domain: 'soilmec.com',
  },
]

const trustedCompanies = [
  {
    name: 'Caterpillar',
    short: 'CAT',
    image: 'https://cdn.simpleicons.org/caterpillar/ffffff',
    description: 'Global leader in heavy machinery for mining, roads, and infrastructure.',
  },
  {
    name: 'Volvo Group',
    short: 'VG',
    image: 'https://cdn.simpleicons.org/volvo/ffffff',
    description: 'Trusted for reliable construction equipment and smart fleet solutions.',
  },
  {
    name: 'Hitachi',
    short: 'H',
    image: 'https://cdn.simpleicons.org/hitachi/ffffff',
    description: 'High-performance excavators and machinery for demanding site operations.',
  },
  {
    name: 'Hyundai',
    short: 'HY',
    image: 'https://cdn.simpleicons.org/hyundai/ffffff',
    description: 'Strong value machinery portfolio for civil and commercial projects.',
  },
  {
    name: 'Siemens',
    short: 'S',
    image: 'https://cdn.simpleicons.org/siemens/ffffff',
    description: 'Industrial technology partner powering automation across projects.',
  },
  {
    name: 'Samsung C&T',
    short: 'SC',
    image: 'https://cdn.simpleicons.org/samsung/ffffff',
    description: 'Engineering and construction powerhouse with global delivery capability.',
  },
]

const projects = [
  {
    title: 'Metro Expansion Package',
    location: 'Dubai, UAE',
    detail: 'Supplied crawler cranes, compact excavators, and concrete systems.',
  },
  {
    title: 'Coastal Port Upgrade',
    location: 'Muscat, Oman',
    detail: 'Delivered high-capacity loaders and road compaction equipment.',
  },
  {
    title: 'Smart Township Development',
    location: 'Riyadh, KSA',
    detail: 'Deployed mixed fleets from Italian and Chinese premium brands.',
  },
]

const serviceCards = [
  {
    title: 'Fleet Consulting',
    text: 'We match project scope with the best-value machinery combination.',
  },
  {
    title: 'Logistics & Delivery',
    text: 'Fast procurement channels and regional shipping coordination.',
  },
  {
    title: 'After-Sales Support',
    text: 'Technical guidance, spare-part pathways, and operator onboarding.',
  },
]

const galleryItems = [
  {
    label: 'Tower crane installation',
    metric: '220T lifting class',
    image:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80',
  },
  {
    label: 'Highway paving package',
    metric: '45 km completed',
    image:
      'https://images.unsplash.com/photo-1471513671800-b09c87e1497c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    label: 'Mining excavator deployment',
    metric: '3 sites in 8 weeks',
    image:
      'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&w=1200&q=80',
  },
  {
    label: 'Urban concrete boom pumps',
    metric: '18-floor pour reach',
    image:
      'https://images.unsplash.com/photo-1599707254554-027aeb4deacd?auto=format&fit=crop&w=1200&q=80',
  },
  {
    label: 'Bulk earthmoving fleet',
    metric: '60+ machine units',
    image:
      'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    label: 'Container yard modernization',
    metric: '4 terminal zones',
    image:
      'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80',
  },
]

const brandHighlights = [
  {
    name: 'Liebherr',
    origin: 'Italian market focus',
    strengths: ['Crawler cranes', 'Mining trucks', 'High uptime engineering'],
    bestFor: 'Large infrastructure and heavy lifting operations.',
    logo: 'LI',
    image:
      'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'CIFA',
    origin: 'Italian concrete specialist',
    strengths: ['Boom pumps', 'Transit mixers', 'Urban pour systems'],
    bestFor: 'Concrete-intensive commercial and tower projects.',
    logo: 'CI',
    image:
      'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'ZOOMLION',
    origin: 'China',
    strengths: ['Smart tower cranes', 'Batching systems', 'Cost-efficient fleets'],
    bestFor: 'Scale-focused developments with integrated IoT operations.',
    logo: 'ZO',
    image:
      'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'SANY',
    origin: 'China',
    strengths: ['Excavators', 'Mobile cranes', 'Strong parts network'],
    bestFor: 'General contracting, roadworks, and earthmoving programs.',
    logo: 'SA',
    image:
      'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'XCMG',
    origin: 'China',
    strengths: ['Road machinery', 'Wheel loaders', 'Foundation equipment'],
    bestFor: 'Transport, mining, and large civil engineering packages.',
    logo: 'XC',
    image:
      'https://images.unsplash.com/photo-1465447142348-e9952c393450?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Komatsu',
    origin: 'Japan',
    strengths: ['Dozers', 'Hydraulic excavators', 'Quarry-ready machines'],
    bestFor: 'High-duty earthmoving and mining productivity targets.',
    logo: 'KO',
    image:
      'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=80',
  },
]

const categoryCoverage = [
  {
    category: 'Earthmoving',
    brands: 'SANY, XCMG, Liebherr',
    units: '8T-120T class',
    icon: 'M3 18h18v2H3v-2Zm2-3h14v2H5v-2Zm3-8h8l3 6H5l3-6Z',
  },
  {
    category: 'Tower Cranes',
    brands: 'ZOOMLION, Liebherr',
    units: '12T-64T class',
    icon: 'M11 3h2v14h-2V3Zm-4 14h10v2H7v-2Zm6-10 7 3-.8 1.8L13 9.2V7Z',
  },
  {
    category: 'Concrete',
    brands: 'CIFA, ZOOMLION',
    units: '36m-63m boom range',
    icon: 'M4 15h16v2H4v-2Zm3-6h10l2 4H5l2-4Zm4-5h2v3h-2V4Z',
  },
  {
    category: 'Roadworks',
    brands: 'XCMG, SANY',
    units: 'Compaction and paving fleets',
    icon: 'M3 16h18v2H3v-2Zm2-4h14v2H5v-2Zm3-5h8v2H8V7Z',
  },
]

const brandFaq = [
  {
    q: 'How do you recommend the right brand?',
    a: 'We evaluate soil profile, cycle time, payload, and fuel targets before proposing options.',
  },
  {
    q: 'Can we mix Italian and Chinese fleets?',
    a: 'Yes. Most clients use blended fleets to optimize both precision output and budget performance.',
  },
  {
    q: 'Do you provide parts and service support?',
    a: 'We arrange parts channels, maintenance schedules, and escalation support through our regional partners.',
  },
]

function ShellLayout({ children }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <div className="site">
      <div className="site__glow" aria-hidden />
      <header className="topbar">
        <Link to="/" className="topbar__brand">
          Rimal Trade
        </Link>
        <button
          type="button"
          className="topbar__menu-button"
          aria-label="Toggle navigation menu"
          aria-expanded={isMobileMenuOpen}
          onClick={() => setIsMobileMenuOpen((open) => !open)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 7h16v2H4V7Zm0 5h16v2H4v-2Zm0 5h16v2H4v-2Z" />
          </svg>
        </button>
        <nav className={`topbar__nav ${isMobileMenuOpen ? 'is-open' : ''}`}>
          <NavLink
            to="/"
            end
            className="topbar__link"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <InlineIcon path="M12 3 3 10v10h6v-6h6v6h6V10l-9-7Z" />
            Home
          </NavLink>
          <NavLink
            to="/brands"
            className="topbar__link"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <InlineIcon path="M3 5h8v6H3V5Zm10 0h8v6h-8V5ZM3 13h8v6H3v-6Zm10 0h8v6h-8v-6Z" />
            Brands
          </NavLink>
          <NavLink
            to="/contact"
            className="topbar__link"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <InlineIcon path="M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Zm0 2 8 5 8-5" />
            Contact
          </NavLink>
        </nav>
      </header>
      <main className="page">{children}</main>
      <footer className="site-footer">
        <p>Rimal Trade - Heavy machinery sourcing across Italy and China.</p>
        <p className="site-footer__line">
          <InlineIcon path="M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Zm0 2 8 5 8-5" />
          infro@rimaltrd.com
        </p>
        <p className="site-footer__line">
          <InlineIcon path="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24c1.1.36 2.3.56 3.6.56a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.6 21 3 13.4 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.3.2 2.5.56 3.6a1 1 0 0 1-.24 1l-2.2 2.2Z" />
          00971551846217
        </p>
      </footer>
    </div>
  )
}

function HomePage() {
  const [activeTrustIndex, setActiveTrustIndex] = useState(0)
  const activeCompany = trustedCompanies[activeTrustIndex]

  const showPrevious = () => {
    setActiveTrustIndex((current) =>
      current === 0 ? trustedCompanies.length - 1 : current - 1,
    )
  }

  const showNext = () => {
    setActiveTrustIndex((current) =>
      current === trustedCompanies.length - 1 ? 0 : current + 1,
    )
  }

  return (
    <>
      <section className="stage" aria-label="Rimal Trade introduction">
        <div className="stage__grid" aria-hidden />
        <div className="stage__orbit" aria-hidden>
          <span className="stage__orbit-ring stage__orbit-ring--1" />
          <span className="stage__orbit-ring stage__orbit-ring--2" />
          <span className="stage__orbit-ring stage__orbit-ring--3" />
        </div>

        <div className="stage__inner">
          <aside className="stage__left">
            <div className="stage__signal">
              <span className="stage__signal-dot" aria-hidden />
              <span className="stage__signal-text">Live fleet network</span>
              <span className="stage__signal-meta">UAE • IT • CN</span>
            </div>

            <h1 className="stage__headline">
              <span className="stage__line stage__line--solid">Move</span>
              <span className="stage__line stage__line--outline">mountains</span>
              <span className="stage__line stage__line--solid">
                with the right
                <em className="stage__accent"> iron.</em>
              </span>
            </h1>

            <p className="stage__lede">
              From Milan-engineered concrete booms to Changsha-built crawler giants —
              Rimal Trade curates heavy machinery for projects that refuse to slow down.
            </p>

            <div className="stage__cta-row">
              <Link to="/brands" className="stage__cta">
                <span>Browse the portfolio</span>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12h12m0 0-5-5m5 5-5 5" />
                </svg>
              </Link>
              <Link to="/contact" className="stage__cta-link">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 12a9 9 0 1 0 18 0 9 9 0 0 0-18 0Zm9-4v8m-4-4h8" />
                </svg>
                <span>Request a quote in 72h</span>
              </Link>
            </div>

            <ul className="stage__chips" aria-label="Specialities">
              <li>Earthmoving</li>
              <li>Tower cranes</li>
              <li>Concrete pumps</li>
              <li>Roadworks</li>
              <li>Mining</li>
            </ul>
          </aside>

          <aside className="stage__right">
            <div className="stage__frame">
              <div className="stage__frame-corner stage__frame-corner--tl" />
              <div className="stage__frame-corner stage__frame-corner--tr" />
              <div className="stage__frame-corner stage__frame-corner--bl" />
              <div className="stage__frame-corner stage__frame-corner--br" />

              <div className="stage__visual">
                <img
                  src="https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=1400&q=80"
                  alt="Heavy machinery on site"
                  loading="eager"
                />
                <div className="stage__visual-mask" aria-hidden />
                <div className="stage__visual-tag">
                  <span className="stage__visual-tag-dot" />
                  Operational since 2014
                </div>
              </div>

              <div className="stage__plate stage__plate--top">
                <span className="stage__plate-label">Tonnage moved · 2025</span>
                <strong>4.2M<i>t</i></strong>
                <span className="stage__plate-trend">▲ 18%</span>
              </div>

              <div className="stage__plate stage__plate--bottom">
                <div className="stage__plate-flags" aria-hidden>
                  <span className="stage__flag stage__flag--it" />
                  <span className="stage__flag stage__flag--cn" />
                </div>
                <span className="stage__plate-label">Sourcing corridors</span>
                <strong>IT ↔ CN ↔ AE</strong>
              </div>
            </div>
          </aside>
        </div>

        <div className="stage__metrics">
          <div className="stage__metric">
            <span className="stage__metric-num">45<i>+</i></span>
            <span className="stage__metric-label">Active clients</span>
          </div>
          <div className="stage__metric">
            <span className="stage__metric-num">120<i>+</i></span>
            <span className="stage__metric-label">Projects delivered</span>
          </div>
          <div className="stage__metric">
            <span className="stage__metric-num">16</span>
            <span className="stage__metric-label">Countries served</span>
          </div>
          <div className="stage__metric">
            <span className="stage__metric-num">24<i>/</i>7</span>
            <span className="stage__metric-label">Field support</span>
          </div>
        </div>

        <div className="stage__ticker" aria-hidden>
          <div className="stage__ticker-track">
            {['Liebherr', 'CIFA', 'ZOOMLION', 'SANY', 'XCMG', 'Komatsu', 'Caterpillar', 'Volvo', 'Hitachi', 'Hyundai'].concat(
              ['Liebherr', 'CIFA', 'ZOOMLION', 'SANY', 'XCMG', 'Komatsu', 'Caterpillar', 'Volvo', 'Hitachi', 'Hyundai']
            ).map((name, i) => (
              <span key={`${name}-${i}`} className="stage__ticker-item">
                <span className="stage__ticker-mark" />
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <h2 className="section__title">Companies that trust us</h2>
        <div className="trust-carousel">
          <button
            type="button"
            className="trust-carousel__nav"
            onClick={showPrevious}
            aria-label="Previous company"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M14.7 6.3a1 1 0 0 1 0 1.4L10.41 12l4.29 4.3a1 1 0 0 1-1.41 1.4l-5-5a1 1 0 0 1 0-1.4l5-5a1 1 0 0 1 1.41 0Z" />
            </svg>
          </button>
          <article className="trust-card" aria-label={activeCompany.name}>
            <span className="trust-pill__fallback" aria-hidden>
              {activeCompany.short}
            </span>
            <img
              src={activeCompany.image}
              alt={activeCompany.name}
              loading="lazy"
              onLoad={(event) => {
                event.currentTarget.closest('.trust-card')?.removeAttribute('data-broken')
              }}
              onError={(event) => {
                event.currentTarget.style.display = 'none'
                event.currentTarget.closest('.trust-card')?.setAttribute('data-broken', 'true')
              }}
            />
            <h3>{activeCompany.name}</h3>
            <p>{activeCompany.description}</p>
          </article>
          <button
            type="button"
            className="trust-carousel__nav"
            onClick={showNext}
            aria-label="Next company"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9.3 17.7a1 1 0 0 1 0-1.4l4.29-4.3-4.29-4.3a1 1 0 1 1 1.41-1.4l5 5a1 1 0 0 1 0 1.4l-5 5a1 1 0 0 1-1.41 0Z" />
            </svg>
          </button>
        </div>
        <div className="trust-carousel__dots">
          {trustedCompanies.map((company, index) => (
            <button
              key={company.name}
              type="button"
              className={`trust-carousel__dot ${index === activeTrustIndex ? 'is-active' : ''}`}
              onClick={() => setActiveTrustIndex(index)}
              aria-label={`Show ${company.name}`}
            />
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="section__title">Our projects</h2>
        <div className="project-grid">
          {projects.map((project) => (
            <article key={project.title} className="project-card">
              <p className="project-card__location">
                <InlineIcon path="M12 2a7 7 0 0 1 7 7c0 5.3-7 13-7 13S5 14.3 5 9a7 7 0 0 1 7-7Zm0 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
                {project.location}
              </p>
              <h3>{project.title}</h3>
              <p>{project.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section section--split">
        <div>
          <h2 className="section__title">What we do</h2>
          <p className="section__lead">
            From sourcing to deployment, we build equipment programs that reduce
            downtime and keep site productivity high.
          </p>
        </div>
        <div className="service-grid">
          {serviceCards.map((service) => (
            <article key={service.title} className="service-card">
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="section__title">Field gallery</h2>
        <div className="gallery-grid">
          {galleryItems.map((item) => (
            <article key={item.label} className="gallery-card">
              <img
                className="gallery-card__image"
                src={item.image}
                alt={item.label}
                loading="lazy"
              />
              <h3>{item.label}</h3>
              <p>{item.metric}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="section__title">Client voice</h2>
        <article className="testimonial">
          <p>
            "Rimal Trade helped us complete our deadline-critical package by combining
            Italian concrete systems with Chinese earthmoving equipment. The support
            team was responsive and practical."
          </p>
          <span>Operations Director, Skyline Infrastructure Group</span>
        </article>
      </section>

      <section className="section section--final">
        <h2 className="section__title">Ready to build your next project?</h2>
        <p className="section__lead">
          Share your project scope and we will prepare a tailored equipment plan.
        </p>
        <Link to="/contact" className="hero__cta section__final-cta">
          Contact sales team
        </Link>
      </section>
    </>
  )
}

function BrandsPage() {
  return (
    <>
      <section className="brands-hero">
        <p className="kicker">OEM Partner Network</p>
        <h2 className="section__title">Brand portfolio built for serious projects</h2>
        <p className="section__lead">
          We combine Italian engineering precision with Chinese manufacturing scale so
          your project gets the right machine for every phase.
        </p>
        <div className="hero__stats">
          <article>
            <strong>5</strong>
            <span>Core international brands</span>
          </article>
          <article>
            <strong>30+</strong>
            <span>Equipment configurations</span>
          </article>
          <article>
            <strong>72h</strong>
            <span>Typical quotation turnaround</span>
          </article>
        </div>
        <div className="brands-hero__banner" aria-hidden />
      </section>

      <section className="section">
        <h2 className="section__title">Featured machinery brands</h2>
        <div className="brand-grid">
          {featuredBrands.map((brand) => (
            <article key={brand.name} className="brand-card">
              <div className="brand-card__logo">
                <img
                  src={`https://logo.clearbit.com/${brand.domain}?size=160`}
                  alt={`${brand.name} logo`}
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.style.display = 'none'
                    const fallback = event.currentTarget.nextElementSibling
                    if (fallback) fallback.style.display = 'flex'
                  }}
                />
                <span className="brand-card__logo-fallback" aria-hidden>
                  {brand.name
                    .split(' ')
                    .filter(Boolean)
                    .slice(0, 2)
                    .map((part) => part[0])
                    .join('')
                    .toUpperCase()}
                </span>
              </div>
              <div className="brand-card__body">
                <div className="brand-card__head">
                  <h3>{brand.name}</h3>
                  <span className="brand-card__badge" aria-label="Brand partner">B</span>
                </div>
                <ul className="brand-card__meta">
                  <li>
                    <InlineIcon path="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm7.93 9h-3.05a15.7 15.7 0 0 0-1.16-5.36A8 8 0 0 1 19.93 11ZM12 4a13.7 13.7 0 0 1 1.5 7h-3A13.7 13.7 0 0 1 12 4ZM4.07 13h3.05a15.7 15.7 0 0 0 1.16 5.36A8 8 0 0 1 4.07 13Zm0-2A8 8 0 0 1 8.28 5.64 15.7 15.7 0 0 0 7.12 11Zm6.43 9a13.7 13.7 0 0 1-1.5-7h3a13.7 13.7 0 0 1-1.5 7Zm5.22-.64A15.7 15.7 0 0 0 16.88 13h3.05a8 8 0 0 1-4.21 5.36Z" />
                    <span>{brand.location}</span>
                  </li>
                  <li>
                    <InlineIcon path="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm0 2c-3.31 0-8 1.66-8 5v3h16v-3c0-3.34-4.69-5-8-5Z" />
                    <span>{brand.employees} Employees</span>
                  </li>
                  <li>
                    <InlineIcon path="M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 16H5V10h14Zm0-12H5V6h14Z" />
                    <span>{brand.founded}</span>
                  </li>
                </ul>
                <p className="brand-card__focus">{brand.focus}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="section__title">Brand spotlight</h2>
        <div className="brand-profile-grid">
          {brandHighlights.map((brand) => (
            <article key={brand.name} className="brand-profile-card">
              <img className="brand-profile-card__image" src={brand.image} alt={brand.name} />
              <div className="brand-profile-card__head">
                <span className="brand-profile-card__logo" aria-hidden>
                  {brand.logo}
                </span>
                <h3>{brand.name}</h3>
              </div>
              <p className="brand-profile-card__origin">{brand.origin}</p>
              <ul>
                {brand.strengths.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="brand-profile-card__best">{brand.bestFor}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="section__title">Category coverage</h2>
        <div className="coverage-grid">
          {categoryCoverage.map((row) => (
            <article key={row.category} className="coverage-card">
              <InlineIcon path={row.icon} />
              <h3>{row.category}</h3>
              <p>{row.brands}</p>
              <span>{row.units}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="section section--split">
        <div>
          <h2 className="section__title">How we support your fleet</h2>
          <p className="section__lead">
            Beyond sourcing, we design a complete brand strategy for availability,
            lifecycle cost, and operator productivity.
          </p>
        </div>
        <div className="service-grid">
          <article className="service-card">
            <h3>Pre-delivery inspection</h3>
            <p>Each machine is validated against performance and compliance standards.</p>
          </article>
          <article className="service-card">
            <h3>Operator orientation</h3>
            <p>Structured handover for safe and efficient machine usage on active sites.</p>
          </article>
          <article className="service-card">
            <h3>Parts continuity</h3>
            <p>Regional pathways for consumables and critical replacements.</p>
          </article>
          <article className="service-card">
            <h3>Lifecycle advisory</h3>
            <p>Recommendations on refresh cycles, resale value, and expansion strategy.</p>
          </article>
        </div>
      </section>

      <section className="section">
        <h2 className="section__title">Brand selection FAQ</h2>
        <div className="faq-grid">
          {brandFaq.map((item) => (
            <article key={item.q} className="faq-card">
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}

function ContactPage() {
  return (
    <section className="contact">
      <h2 className="section__title">Contact our machinery desk</h2>
      <p>
        Get pricing, availability, and shipping timelines for Italian and Chinese
        heavy equipment. Our team replies with tailored solutions for your site needs.
      </p>
      <div className="contact__layout">
        <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
          <h3>Send an inquiry</h3>
          <label>
            Full name
            <input type="text" name="fullName" placeholder="Your name" required />
          </label>
          <label>
            Company
            <input type="text" name="company" placeholder="Company name" />
          </label>
          <label>
            Email
            <input type="email" name="email" placeholder="name@company.com" required />
          </label>
          <label>
            Phone
            <input type="tel" name="phone" placeholder="00971551846217" />
          </label>
          <label>
            Requirement details
            <textarea
              name="message"
              rows="5"
              placeholder="Tell us your project type, machine category, and timeline."
              required
            />
          </label>
          <button type="submit" className="contact-form__submit">
            Send request
          </button>
        </form>

        <div className="contact__side">
          <div className="contact__grid">
            <article className="contact__card">
              <h3 className="contact__card-title">
                <InlineIcon path="M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Zm0 2 8 5 8-5" />
                Email
              </h3>
              <div className="contact__emails">
                <a href="mailto:infro@rimaltrd.com">infro@rimaltrd.com</a>
              </div>
            </article>
            <article className="contact__card">
              <h3 className="contact__card-title">
                <InlineIcon path="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24c1.1.36 2.3.56 3.6.56a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.6 21 3 13.4 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.3.2 2.5.56 3.6a1 1 0 0 1-.24 1l-2.2 2.2Z" />
                Phone
              </h3>
              <a href="tel:00971551846217">00971551846217</a>
            </article>
            <article className="contact__card">
              <h3 className="contact__card-title">
                <InlineIcon path="M12 2a10 10 0 1 0 10 10h-2a8 8 0 1 1-8-8V2Zm1 5h-2v6l5 3 1-1.7-4-2.3V7Z" />
                Office Hours
              </h3>
              <span>Mon-Sat, 9:00 AM to 7:00 PM</span>
            </article>
            <article className="contact__card">
              <h3 className="contact__card-title">
                <InlineIcon path="M12 2a7 7 0 0 1 7 7c0 5.3-7 13-7 13S5 14.3 5 9a7 7 0 0 1 7-7Zm0 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
                HQ Location
              </h3>
              <span>Dubai Industrial City, UAE</span>
            </article>
          </div>
          <div className="contact__map">
            <iframe
              title="Rimal Trade location map"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps?q=Dubai%20Industrial%20City&output=embed"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <ShellLayout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/brands" element={<BrandsPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </ShellLayout>
  )
}
