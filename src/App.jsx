import { useEffect, useState } from 'react'
import BlurText from './bits/BlurText.jsx'
import SpotlightCard from './bits/SpotlightCard.jsx'
import AnimatedContent from './bits/AnimatedContent.jsx'
import Magnet from './bits/Magnet.jsx'
import ShinyText from './bits/ShinyText.jsx'
import LogoLoop from './bits/LogoLoop.jsx'
import Noise from './bits/Noise.jsx'
import ClickSpark from './bits/ClickSpark.jsx'
import DotGrid from './bits/DotGrid.jsx'
import StarBorder from './bits/StarBorder.jsx'

const projects = [
  {
    wide: true,
    label: 'Solo developer · Business system',
    title: 'SouvenirPOS',
    short: "Point-of-sale system for my family's souvenir shop: API, web app and Android cashier app.",
    text: "A point-of-sale system for my family's souvenir shop in Cebu. I wrote the software requirements specification first, then built the API, the web app and the Android cashier app myself.",
    points: [
      'REST API in Spring Boot with JWT login and BCrypt password hashing.',
      'Supabase (PostgreSQL) database.',
      'Android cashier app in Kotlin and Jetpack Compose.',
      "Staff attendance that checks the employee's location.",
    ],
    tags: ['Spring Boot', 'Java', 'React', 'Kotlin', 'Jetpack Compose', 'PostgreSQL', 'JWT'],
  },
  {
    label: 'Solo developer',
    title: 'POS + Inventory System',
    short: "Web POS and inventory system for a retail store, on Supabase and Cloudflare.",
    text: 'A web point-of-sale and inventory system for a retail store. I moved its database from Firebase to Supabase and hosted the app on Cloudflare.',
    link: { href: 'https://github.com/chieeng/POS', text: 'github.com/chieeng/POS' },
    tags: ['JavaScript', 'Supabase', 'Firebase', 'Cloudflare'],
    video: 'pos.mp4',
    videoLabel: 'Screen recording of a practice sale in the POS: adding items, taking cash and the receipt',
  },
  {
    label: 'Capstone · Team of five · In progress',
    title: 'D-R Adventure',
    short: "Offline mobile game that teaches Grade 4 pupils the Filipino d/r rule.",
    text: 'An offline island-adventure mobile game where Grade 4 pupils learn the Filipino d/r rule (din/rin, daw/raw, dito/rito) through play. When an answer is off, the game explains the rule behind it.',
    tags: ['Godot 4', 'Android', 'Game-based learning'],
    video: 'dr-adventure.mp4',
    videoLabel: 'Gameplay clip from D-R Adventure: the fishing practice on the first island',
  },
  {
    label: 'Co-developer · CSIT321',
    title: 'Horizons Tower',
    short: "Hotel booking and management web app with guest and admin roles.",
    text: "A hotel booking and management web app built from our functional specification, with guest and admin roles. I also wrote a 39-case test suite as QA tester for another team's hotel system.",
    tags: ['Web app', 'Functional spec', 'QA testing'],
  },
  {
    label: 'Final project · Applied AI',
    title: 'Giya: Simala Pilgrim Guide',
    short: "Chatbot that plans trips to Simala Shrine in English, Cebuano or Tagalog.",
    text: 'A chatbot that helps visitors plan a trip to Simala Shrine in English, Cebuano or Tagalog. It answers from a Simala knowledge base (RAG), calls tools for trip cost, crowd level and weather, and blocks and logs prompt-injection attempts.',
    tags: ['Python', 'Streamlit', 'Gemini API', 'RAG'],
    video: 'giya.mp4',
    videoLabel: 'Screen recording of Giya planning a trip to Simala Shrine',
  },
  {
    wide: true,
    label: 'Class project · CSIT349',
    title: 'Philippine Earthquake Clustering',
    short: "Clustering of 979 Philippine earthquakes from USGS data.",
    text: 'Grouped 979 Philippine earthquakes from USGS data (1965 to 2016) with K-means, GMM, DBSCAN and SLINK, then fitted the Gutenberg-Richter law with linear regression.',
    tags: ['Python', 'pandas', 'scikit-learn', 'Jupyter'],
  },
]

const skills = [
  ['Programming', 'Java, Python, Kotlin, JavaScript, C, C++, SQL'],
  ['Web and backend', 'HTML, CSS, React, Node.js, Spring Boot, Django'],
  ['Databases and cloud', 'MySQL, Supabase (PostgreSQL), Firebase, AWS, Cloudflare'],
  ['Data and AI', 'pandas, scikit-learn, Jupyter, Streamlit, Gemini API'],
  ['AI tools', 'Claude Code'],
  ['Tools', 'Git, GitHub, Android Studio, IntelliJ IDEA, ServiceNow Studio, MS Office, Canva'],
]

const certs = [
  ['AWS Academy Graduate: Cloud Architecting', 'AWS Academy', 'Nov 2026'],
  ['AWS Academy Graduate: Generative AI Foundations', 'AWS Academy', 'Nov 2026'],
  ['AWS Academy Graduate: Cloud Foundations, 20 hours', 'AWS Academy', 'Oct 2026'],
  ['AI Ready ASEAN learning modules, 12 hours', 'ASEAN Foundation', 'Oct 2026'],
  ['Artificial Intelligence Fundamentals and IT Fundamentals', 'IBM SkillsBuild', 'Jul, Aug 2026'],
  ['Python, Pandas and Data Cleaning', 'Kaggle', 'Feb, Apr 2026'],
  ['Introduction to HTML', 'Sololearn', 'Sep 2025'],
  ['Hour of AI: Mix & Move with AI', 'Code.org', ''],
]

const education = [
  ['BS Information Technology', 'Cebu Institute of Technology - University', '4th year'],
  ['Senior High School', 'Cebu Institute of Technology - University', '2020'],
]

const stack = [
  'Java', 'Spring Boot', 'React', 'Kotlin', 'Jetpack Compose', 'Python', 'SQL',
  'PostgreSQL', 'Supabase', 'Firebase', 'AWS', 'Cloudflare', 'Node.js', 'Django', 'Git',
].map(name => ({ node: <span className="stack-item">{name}</span>, title: name, ariaLabel: name }))

function useDarkMode() {
  const query = '(prefers-color-scheme: dark)'
  const [dark, setDark] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const onChange = e => setDark(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return dark
}

function Reveal({ children, className = '', delay = 0 }) {
  return (
    <AnimatedContent distance={40} duration={0.7} delay={delay} threshold={0.15} className={`reveal ${className}`}>
      {children}
    </AnimatedContent>
  )
}

function Demo({ file, label }) {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  return (
    <video
      className="demo"
      src={import.meta.env.BASE_URL + 'media/' + file}
      aria-label={label}
      autoPlay={!still}
      muted
      loop
      playsInline
      controls
      preload="metadata"
    />
  )
}

function Rows({ items }) {
  return (
    <ul className="certs">
      {items.map(([name, issuer, date]) => (
        <li key={name}>
          <span className="name">{name}</span>
          <span className="issuer">{issuer}</span>
          <span className="mono date">{date}</span>
        </li>
      ))}
    </ul>
  )
}

const TABS = [
  ['projects', 'Projects'],
  ['skills', 'Skills'],
  ['credentials', 'Credentials'],
]

// Projects with a demo clip come first so the top row is all video.
const ordered = [...projects.filter(x => x.video), ...projects.filter(x => !x.video)]

function Pane({ id, children }) {
  return (
    <AnimatedContent key={id} trigger="mount" distance={18} duration={0.45} className="pane">
      {children}
    </AnimatedContent>
  )
}

export default function App() {
  const dark = true // the site is always dark so it looks the same on every device
  const accent = dark ? '#6fd0bb' : '#0f6b5c'
  const [tab, setTab] = useState('projects')

  return (
    <ClickSpark sparkColor={accent} sparkSize={10} sparkRadius={18} sparkCount={8} duration={400}>
    <div className="split">
      <aside className="photo-col">
        <img className="photo" src={import.meta.env.BASE_URL + 'media/portrait.jpg'} alt="Portrait of Ritchie Jay D. Erag" />
        <Noise opacity={0.09} size={1} fps={10} contrast={0.5} />
        <div className="photo-shade" />
        <div className="nameblock">
          <div className="hello">Hi, I'm</div>
          <h1 className="bigname"><span className="outline">Erag,</span><br />Ritchie Jay D.</h1>
          <div className="degree">Bachelor of Science in Information Technology</div>
        </div>
      </aside>

      <main className="side">
        <div className="dots" aria-hidden="true">
          <DotGrid
            dotSize={3}
            gap={26}
            baseColor={dark ? '#2a2824' : '#ddd6c7'}
            activeColor={accent}
            proximity={120}
            glow={0.3}
            clickShock={false}
          />
        </div>
        <div className="intro">
          <ShinyText text="Open to OJT placements" className="mono status" color={dark ? '#a29a8b' : '#6a645a'} shineColor={accent} speed={3} />
          <BlurText
            text="I build software that small businesses run on."
            className="tagline"
            animateBy="words"
            direction="top"
            delay={70}
          />
          <p className="bio">4th-year IT student at Cebu Institute of Technology - University.</p>
          <div className="btns">
            <Magnet padding={40} magnetStrength={4}>
              <StarBorder as="a" href="mailto:eragritchiegg@gmail.com" className="star-btn" color={accent} radius={999} duration={5} theme={dark ? 'dark' : 'light'}>
                Email me
              </StarBorder>
            </Magnet>
            <Magnet padding={40} magnetStrength={4}>
              <a className="btn" href="https://github.com/chieeng">GitHub</a>
            </Magnet>
          </div>
        </div>

        <div className="tabs" role="tablist" aria-label="Sections">
          {TABS.map(([id, label]) => (
            <button key={id} role="tab" aria-selected={tab === id} className="tab-btn" onClick={() => setTab(id)}>
              {label}
            </button>
          ))}
        </div>

        {tab === 'projects' && (
          <Pane id="projects">
            <p className="mono ai-note">Most of these were built with AI coding tools (Claude Code), directed and tested by me.</p>
            <div className="grid3">
              {ordered.map(p => (
                <SpotlightCard
                  key={p.title}
                  className="card mini"
                  theme={dark ? 'dark' : 'light'}
                  spotlightColor={accent}
                  spotlightSize={280}
                  intensity={0.2}
                >
                  {p.video && <Demo file={p.video} label={p.videoLabel} />}
                  <div className="mono">{p.label}</div>
                  <h3>{p.title}</h3>
                  <p>{p.short}</p>
                  {p.link && <p><a className="link" href={p.link.href}>{p.link.text}</a></p>}
                  <div className="tags">{p.tags.slice(0, 3).map(t => <span className="tag" key={t}>{t}</span>)}</div>
                </SpotlightCard>
              ))}
            </div>
          </Pane>
        )}

        {tab === 'skills' && (
          <Pane id="skills">
            <div className="skills">
              {skills.map(([label, value]) => (
                <div className="skill-row" key={label}>
                  <span className="mono">{label}</span><span>{value}</span>
                </div>
              ))}
            </div>
            <div className="stack">
              <LogoLoop logos={stack} speed={45} gap={44} logoHeight={22} ariaLabel="Technologies I use" draggable={false} />
            </div>
          </Pane>
        )}

        {tab === 'credentials' && (
          <Pane id="credentials">
            <div className="cred">
              <div>
                <div className="mono cred-head">Certifications</div>
                <Rows items={certs} />
              </div>
              <div>
                <div className="mono cred-head">Education</div>
                <Rows items={education} />
              </div>
            </div>
          </Pane>
        )}

        <div className="mono credit2">eragritchiegg@gmail.com · github.com/chieeng<br />Ritchie Jay D. Erag · 2026 · Built with React, React Bits and Claude Code</div>
      </main>
    </div>
    </ClickSpark>
  )
}
