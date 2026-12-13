
import { useMemo, useState } from 'react'
import { Link, Route, Routes, useParams } from 'react-router-dom'
import { Atom, Search, ArrowUpRight, ArrowLeft, ExternalLink } from 'lucide-react'
import { Analytics } from '@vercel/analytics/react'
import { sections, sectionNames, Topic } from './data'

function Header() {
  const [query, setQuery] = useState('')
  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    return Object.entries(sections).flatMap(([section, topics]) =>
      topics.flatMap(topic => [
        ...(topic.title.toLowerCase().includes(q) ? [{ label: topic.title, to: `/${section}/${slug(topic.title)}`, sub: sectionNames[section] }] : []),
        ...topic.links.filter(item => item.title.toLowerCase().includes(q)).map(item => ({ label: item.title, to: `/${section}/${slug(topic.title)}`, sub: topic.title }))
      ])
    )
  }, [query])

  return (
    <header className="topbar">
      <Link to="/" className="brand">
        <span className="brand-mark"><Atom size={25}/></span>
        <span><b>Mevrouw Kal</b><small>Natuurkunde & Scheikunde</small></span>
      </Link>
      <nav>
        <Link to="/vaardigheden">Vaardigheden</Link>
        <Link to="/natuurkunde">Natuurkunde</Link>
        <Link to="/scheikunde">Scheikunde</Link>
      </nav>
      <div className="search-wrap">
        <Search size={18}/>
        <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Zoeken..." aria-label="Zoeken"/>
        {query && (
          <div className="search-results">
            {results.length ? results.map((r,i)=><Link key={i} to={r.to} onClick={()=>setQuery('')}><b>{r.label}</b><small>{r.sub}</small></Link>) : <p>Geen resultaten gevonden</p>}
          </div>
        )}
      </div>
    </header>
  )
}

function TileArt({ type }: {type:string}) {
  if (type === 'Vaardigheden') return <div className="art art-skills"><div className="calc-card"><span>ƒ(x)</span><i>＋　−　×　÷</i><i>↗　▥　√</i></div><span className="art-dot one"/><span className="art-dot two"/></div>
  if (type === 'Natuurkunde') return <div className="art art-physics"><div className="orbit o1"/><div className="orbit o2"/><div className="planet"/></div>
  return <div className="art art-chem"><div className="flask"><span/></div><div className="bubble b1"/><div className="bubble b2"/><div className="molecule">●—●<br/>　╲●</div></div>
}

function Home() {
  const cards = [
    {name:'Vaardigheden', desc:'Rekenen, formules en grafieken', to:'/vaardigheden'},
    {name:'Natuurkunde', desc:'Begrijpen door te ontdekken', to:'/natuurkunde'},
    {name:'Scheikunde', desc:'Experimenteren en oefenen', to:'/scheikunde'}
  ]

  return <>
    <section className="hero">
      <div className="hero-copy">
        <span className="eyebrow">JOUW DIGITALE LEEROMGEVING</span>
        <h1>Welkom bij<br/><em>Mevrouw Kal!</em></h1>
        <p>Ontdek, oefen en begrijp. Een plek waar natuurkunde en scheikunde tot leven komen.</p>
      </div>
      <div className="hero-visual">
        <div className="hero-orbit orbit-a"/>
        <div className="hero-orbit orbit-b"/>
        <div className="hero-atom"><Atom size={150} strokeWidth={1.1}/></div>
        <span className="spark s1">✦</span>
        <span className="spark s2">✧</span>
        <span className="spark s3">•</span>
      </div>
    </section>

    <section className="cards-section">
      <div className="section-intro">
        <span className="eyebrow">KIES JE ONDERDEEL</span>
        <h2>Waar gaan we mee aan de slag?</h2>
      </div>
      <div className="main-cards">
        {cards.map((c,i)=>
          <Link to={c.to} className={`main-card card-${i}`} key={c.name}>
            <TileArt type={c.name}/>
            <div className="card-copy">
              <span className="card-number">0{i+1}</span>
              <h3>{c.name}</h3>
              <p>{c.desc}</p>
              <span className="round-arrow"><ArrowUpRight size={20}/></span>
            </div>
          </Link>
        )}
      </div>
    </section>
  </>
}

function slug(s:string) {
  return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
}

function SectionPage() {
  const { section } = useParams()
  const key = section || ''
  const topics = sections[key]

  if (!topics) return <main className="content"><h1>Pagina niet gevonden</h1><Link to="/">Terug naar home</Link></main>

  return (
    <main className="content">
      <div className="page-heading">
        <span className="eyebrow">MEVROUW KAL / LEEROMGEVING</span>
        <h1>{sectionNames[key]}</h1>
        <p>Kies een onderwerp om te ontdekken, te oefenen en verder te leren.</p>
      </div>
      <div className="topic-grid">
        {topics.map((topic,i)=>
          <Link key={topic.title} to={`/${key}/${slug(topic.title)}`} className="topic-card">
            <span className="topic-icon">{topic.icon}</span>
            <span className="topic-index">0{i+1}</span>
            <h2>{topic.title}</h2>
            <p>{topic.description}</p>
            <span className="topic-link">Bekijk onderwerp <ArrowUpRight size={17}/></span>
          </Link>
        )}
      </div>
    </main>
  )
}

function TopicPage() {
  const { section, topicSlug } = useParams()
  const topic = (sections[section || ''] || []).find(t=>slug(t.title)===topicSlug) as Topic | undefined

  if (!topic) return <main className="content"><h1>Onderwerp niet gevonden</h1><Link to="/">Terug naar home</Link></main>

  return (
    <main className="content">
      <Link className="back-link" to={`/${section}`}>
        <ArrowLeft size={17}/> Terug naar {sectionNames[section || '']}
      </Link>
      <div className="page-heading topic-heading">
        <span className="eyebrow">{sectionNames[section || '']?.toUpperCase()}</span>
        <h1>{topic.title}</h1>
        <p>{topic.description}</p>
      </div>
      <div className="resource-list">
        {topic.links.length ? topic.links.map((item,i)=>(
          item.appletUrl ? (
            <Link
              className="resource-link"
              to={`/${section}/${topicSlug}/applet/${slug(item.title)}`}
              key={i}
            >
              <span className="resource-number">{String(i+1).padStart(2,'0')}</span>
              <span className="resource-title">{item.title}<small>{item.kind || 'Interactieve applet'}</small></span>
              <span className="resource-arrow"><ArrowUpRight size={19}/></span>
            </Link>
          ) : (
            <a className="resource-link" href={item.url} key={i} target="_blank" rel="noreferrer">
              <span className="resource-number">{String(i+1).padStart(2,'0')}</span>
              <span className="resource-title">{item.title}<small>{item.kind || 'Lesmateriaal'}</small></span>
              <span className="resource-arrow"><ExternalLink size={19}/></span>
            </a>
          )
        )) : (
          <div className="empty-state">
            <span>✧</span>
            <h2>Hier komt het lesmateriaal</h2>
            <p>De inhoud voor dit onderwerp voegen we later samen toe.</p>
          </div>
        )}
      </div>
    </main>
  )
}

function AppletPage() {
  const { section, topicSlug, appletSlug } = useParams()

  const topic = (sections[section || ''] || []).find(
    t => slug(t.title) === topicSlug
  )

  const applet = topic?.links.find(
    item => slug(item.title) === appletSlug && item.appletUrl
  )

  if (!topic || !applet || !applet.appletUrl) {
    return <main className="content"><h1>Applet niet gevonden</h1><Link to="/">Terug naar home</Link></main>
  }

  return (
    <main className="content applet-page">
      <Link className="back-link" to={`/${section}/${topicSlug}`}>
        <ArrowLeft size={17}/> Terug naar {topic.title}
      </Link>

      <div className="page-heading topic-heading">
        <span className="eyebrow">{topic.title.toUpperCase()}</span>
        <h1>{applet.title}</h1>
        <p>{applet.kind || 'Interactieve applet'}</p>
      </div>

      <div className="applet-frame-wrap">
        <iframe
          src={applet.appletUrl}
          title={applet.title}
          className="applet-frame"
          allowFullScreen
        />
      </div>
    </main>
  )
}

export default function App() {
  return (
    <div className="site-shell">
      <Header/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/:section" element={<SectionPage/>}/>
        <Route path="/:section/:topicSlug/applet/:appletSlug" element={<AppletPage/>}/>
        <Route path="/:section/:topicSlug" element={<TopicPage/>}/>
      </Routes>

      <Analytics />

      <footer>
        <div className="footer-brand"><Atom size={20}/> Mevrouw Kal</div>
        <span>Natuurkunde & Scheikunde · Ontdek. Oefen. Begrijp.</span>
      </footer>
    </div>
  )
}
