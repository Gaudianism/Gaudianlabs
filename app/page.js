const services = [
  {
    title: 'Advisory',
    desc: 'End-to-end planning from Web3 strategy and partnership design to execution roadmaps.',
  },
  {
    title: 'Technology',
    desc: 'Hands-on technology support across digital assets, community systems, DApps, and on/off-chain integration.',
  },
  {
    title: 'Growth',
    desc: 'Global growth acceleration through PR, KOL, community marketing, and launch operations.',
  },
  {
    title: 'Global',
    desc: 'Regional execution across APAC, China, and North America with one consistent global playbook.',
  },
]

const highlights = [
  ['PROJECT DELIVERED', '300+'],
  ['PARTNERS', '100+'],
  ['COUNTRIES', '40+'],
  ['GLOBAL TRACTION', '1.8B+'],
]

const news = [
  'The Lab has been acquired and has entered a new growth phase with a broader global focus.',
  'How we are collaborating with founders and communities in global Web3 growth programs.',
  'Recent events and activations in Asia-focused markets and beyond.',
]

const portfolio = [
  'Global exchange growth program with community-led activation and measurable user expansion.',
  'International conference launch plan with attendance exceeding goals and high-profile sponsor adoption.',
  'Brand trust strengthening through PR and launch operations for key ecosystem milestones.',
  'Token utility campaign and staking initiative that improved engagement and campaign participation.',
]

const clients = [
  'WEB3 INFRA',
  'DEFI',
  'P2E GAME',
  'NFT MARKETS',
  'LAYER1 / LAYER2',
  'CEX & LIQUIDITY',
  'KOL & COMMUNITY NETWORKS',
  'TOKENIZED ECOSYSTEM',
  'DAO & GOVERNANCE',
]

const GaudianMark = () => (
  <div className='brand-wrap' aria-label='GaudianLabs Logo'>
    <span className='brand-mark' aria-hidden='true'>
      <svg viewBox='0 0 64 64' role='img' aria-hidden='true'>
        <defs>
          <linearGradient id='gmark' x1='0' x2='1' y1='0' y2='1'>
            <stop offset='0%' stopColor='#8df7ff' />
            <stop offset='100%' stopColor='#70c2ff' />
          </linearGradient>
        </defs>
        <circle cx='32' cy='32' r='29' fill='url(#gmark)' opacity='0.22' />
        <path
          d='M18 40.5L32 23.5L46 40.5'
          fill='none'
          stroke='url(#gmark)'
          strokeWidth='5'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M21 31.5L32 15L43 31.5'
          fill='none'
          stroke='#ffffff'
          strokeWidth='3'
          strokeLinecap='round'
          strokeLinejoin='round'
          opacity='0.9'
        />
      </svg>
    </span>
    <span className='brand-text'>GaudianLabs</span>
  </div>
)

function SectionLabel({ title }) {
  return <h2>{title}</h2>
}

export default function Home() {
  return (
    <>
      <header>
        <div className='container nav'>
          <GaudianMark />
          <nav className='nav-links'>
            <a href='#lab'>The Lab</a>
            <a href='#news'>News</a>
            <a href='#portfolio'>Portfolio</a>
            <a href='#clients'>Clients</a>
            <a href='#contact'>Contact</a>
          </nav>
        </div>
      </header>

      <main className='container'>
        <section className='hero'>
          <span className='badge'>The Next Chapter with ACTIV8 Lab</span>
          <p className='lead'>We are a full stack Web3 solutions provider with a reach throughout the Asia Pacific region.</p>
          <h1>Activate your alpha.</h1>
          <p className='lead'>
            From building communities to shaping blockchain brands, we help you navigate cold winters and exciting bull runs with execution
            that actually ships.
          </p>
          <div className='hero-actions'>
            <a className='btn primary' href='#contact'>Get in touch</a>
            <a className='btn' href='#portfolio'>View work</a>
          </div>
        </section>

        <section id='lab' className='section'>
          <SectionLabel title='We shake up Web3 in APAC + China' />
          <p>From DeFi to NFTs to infrastructure, we incubate ideas to market-ready products and scale existing ventures with precision.</p>
          <div className='grid'>
            {services.map((service) => (
              <article className='card' key={service.title}>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section className='section'>
          <div className='stats'>
            {highlights.map((item) => (
              <div className='stat' key={item[0]}>
                <div className='num'>{item[1]}</div>
                <div>{item[0]}</div>
              </div>
            ))}
          </div>
        </section>

        <section id='news' className='section'>
          <div className='news-wrap'>
            <SectionLabel title='News' />
            <div className='news-grid'>
              {news.map((item) => (
                <div className='item news-item' key={item}>
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id='portfolio' className='section'>
          <SectionLabel title='Portfolio' />
          <p>We are results-driven and deliver impact-focused work.</p>
          <div className='grid'>
            {portfolio.map((item) => (
              <article className='card' key={item}>
                <h3>Case</h3>
                <p>{item}</p>
              </article>
            ))}
          </div>
        </section>

        <section id='clients' className='section'>
          <SectionLabel title='Clients' />
          <div className='logo-list'>
            {clients.map((name) => (
              <div className='logo' key={name}>{name}</div>
            ))}
          </div>
        </section>

        <section id='contact' className='section'>
          <SectionLabel title='Contact' />
          <p>Connect with our team for your next Web3 project.</p>
          <div className='item contact-item'>
            <p>Email: contact@gaudianlabs.io</p>
          </div>
        </section>
      </main>

      <footer>
        <div className='container'>Transforming Visions into Reality, All From One Lab.</div>
      </footer>
    </>
  )
}
