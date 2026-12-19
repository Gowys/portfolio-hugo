import { useEffect, useRef, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, ArrowUp, Download, Menu, X, Copy, Check, MapPin } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { Cursor, Reveal, Progress } from './components/Effects'
import Portrait from './components/Portrait'
import Projects from './components/Projects'
import Tools from './components/Tools'
import logo from '../favicon.svg'
import { publicAsset } from './utils/publicAsset'

const email = 'hugoestowork@gmail.com'
const roles = [
  ['Jun – Sep 2026','Technical Writer','PT Adhyamitra Tata Sarana',
    'Di proyek TI untuk instansi pemerintah, saya mencatat poin penting dari pembahasan tim, memperjelas dokumen sistem, dan mempresentasikan progres. Saat menulis, saya membedakan apa yang sudah berjalan, apa yang sedang dikerjakan, dan apa yang masih perlu dikonfirmasi. Detail proyek tetap di internal tim.'],
  ['Feb – Apr 2026','Front-End Engineer Trainee','Korea-ASEAN Digital Academy · KADA – NIPA',
    'Bersama tim Yorindo, saya mengerjakan formulir pendaftaran dan dashboard acara di React. Salah satu tantangannya, jumlah orang yang mendaftar bisa berbeda dari jumlah orang yang menjawab survei. Saya memeriksa respons API lewat Postman sebelum menampilkannya di dashboard.', 'yorindo'],
  ['Jun – Agu 2024','UI/UX Designer Intern','PT Kereta Api Indonesia (Persero)',
    'Saya merancang alur pelacakan kargo antarstasiun di Figma. Prototipe interaktif membantu saya membahas urutan pencarian dan tampilan detail kiriman dengan pengembang sebelum desain diterapkan.', 'rcs'],
]
const socials = [
  ['GitHub','https://github.com/Gowys'],['LinkedIn','https://linkedin.com/in/hugo-abigael-7a9b1b290'],
  ['Behance','https://behance.net/hgabigael'],['Instagram','https://instagram.com/hgabigael_'],
]

function Nav() {
  const [open,setOpen] = useState(false)
  const toggle = useRef(null)
  return <header className="topbar" onKeyDown={e=>{if(e.key==='Escape'&&open){setOpen(false);toggle.current.focus()}}}
    onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget)) setOpen(false)}}
    onClick={e=>{if(e.target.closest('a'))setOpen(false)}}>
    <Progress/>
    <div className="wrap nav-inner">
      <a className="brand" href="#home" aria-label="Hugo Abigael, beranda">
        <img width="44" height="42" src={logo} alt=""/>Hugo<span>.</span>
      </a>
      <button ref={toggle} className="menu icon" aria-label="Menu navigasi" aria-expanded={open} aria-controls="nav" onClick={()=>setOpen(!open)}>
        {open?<X/>:<Menu/>}
      </button>
      <nav id="nav" className={open?'expanded':''} aria-label="Navigasi utama">
        <a href="#projects">Karya</a><a href="#archive">Arsip</a><a href="#about">Tentang</a><a href="#experience">Pengalaman</a>
      </nav>
      <a href="#contact" className="nav-contact">Kontak <ArrowUpRight size={18}/></a>
    </div>
  </header>
}

function Hero() {
  return <section className="hero wrap" aria-labelledby="intro">
    <div className="hero-title">
      <div className="greeting">Halo, saya <svg aria-hidden="true" width="75" height="39" viewBox="0 0 80 45"><path d="M3 6Q48 -4 72 38M51 32L73 39L74 17"/></svg></div>
      <h1 id="intro">Hugo <br/>Abigael<span>.</span></h1>
    </div>
    <Portrait/>
    <div className="hero-copy">
      <p>Saya membuat web, merancang UI/UX, dan menulis dokumentasi. Biasanya dimulai dari satu pertanyaan kecil, <em>“Kok ribet, ya?”</em></p>
      <div className="hero-actions">
        <a className="btn primary" href="#projects">Lihat karya <ArrowDownRight/></a>
        <a className="text-link" href={publicAsset('Hugo-Abigael-CV.pdf')} download>Unduh CV <Download size={18}/></a>
      </div>
    </div>
  </section>
}

function About() {
  return <section className="about" id="about">
    <div className="wrap">
      <Reveal className="bio">
        <div><span className="eyebrow"><MapPin size={16}/> Bandung, Indonesia</span>
          <h2>Di balik <br/>layar<span>.</span></h2></div>
        <div>
          <p className="lead">Bagi saya, bagian seru dari membuat aplikasi sering kali ada di detail kecil. Contohnya, sisa satu rupiah di <a href="#karya/patungin">Patungin</a>.</p>
          <p>Saya lulusan Sistem Informasi ITENAS Bandung. Saat magang di KAI, saya belajar menyusun alur di Figma. Di KADA, saya belajar menghubungkan antarmuka React dengan data dari API. Di Adhyamitra, saya belajar menjelaskan cara kerja sistem lewat dokumentasi.</p>
          <p>Di luar proyek, saya pernah menjadi anggota humas sekaligus penyanyi di Jinggaswara ITENAS. Kalau pernah melihat saya di acara kampus, mungkin waktu itu saya sedang memegang mikrofon. Atau malah sibuk mengurus proposal.</p>
          <div className="school"><strong>S1 Sistem Informasi</strong><span>ITENAS · 2021–2025 · IPK 3,69/4,00</span></div>
        </div>
      </Reveal>
      <Reveal className="skills"><h3>Alat yang pernah saya pakai</h3><Tools/></Reveal>
    </div>
  </section>
}

function Experience() {
  return <section id="experience" className="section wrap">
    <Reveal><h2>Pengalaman<span>.</span></h2></Reveal>
    <ol className="timeline">
      {roles.map(([date,title,company,description,id])=><li key={title}>
        <Reveal className="job">
          <span className="eyebrow">{date}</span>
          <div><h3>{title}</h3><strong>{company}</strong></div>
          <div><p>{description}</p>{id && <a href={'#karya/'+id} className="text-link">Baca studi kasus <ArrowUpRight size={17}/></a>}</div>
        </Reveal>
      </li>)}
    </ol>
    <Reveal className="community">
      <h3>Di luar jam kerja</h3>
      <p>Saya pernah membantu dokumentasi acara HIMSI dan kegiatan PMK &amp; KMK, mengurus logistik bersih-bersih Sungai Cikapundung bersama River Cleanup Indonesia, serta ikut mengembangkan <a href="#karya/modul">modul belajar untuk anak SD</a>.</p>
    </Reveal>
  </section>
}

function Contact() {
  const [toast,setToast] = useState('')
  const timer = useRef()
  useEffect(()=>()=>clearTimeout(timer.current),[])
  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setToast('Email tersalin!')
    } catch {
      const range = document.createRange()
      range.selectNodeContents(document.getElementById('email'))
      window.getSelection().removeAllRanges()
      window.getSelection().addRange(range)
      setToast('Alamat email sudah dipilih. Salin dari sini, ya.')
    }
    clearTimeout(timer.current)
    timer.current = setTimeout(()=>setToast(''),2800)
  }
  return <footer id="contact">
    <div className="wrap">
      <Reveal className="contact-content">
        <div className="eyebrow"><i/> Terbuka untuk peluang kerja</div>
        <h2>Yuk, ngobrol<em>.</em></h2>
        <p>Ada posisi yang cocok atau ingin membahas salah satu proyek saya?</p>
        <div className="email">
          <a href={'mailto:'+email} id="email">{email}</a>
          <button className="icon" onClick={copy} aria-label="Salin email">{toast==='Email tersalin!'?<Check/>:<Copy/>}</button>
        </div>
      </Reveal>
      <div className="footer-line">
        <span>© {new Date().getFullYear()} Hugo Abigael</span>
        <div className="socials">{socials.map(([name,url])=><a key={name} href={url} target="_blank" rel="noreferrer">{name}<ArrowUpRight size={17}/></a>)}</div>
        <a href="#home" className="icon" aria-label="Kembali ke atas"><ArrowUp/></a>
      </div>
    </div>
    <div role="status" className="toast-region">
      <AnimatePresence>{toast && <motion.div className="toast" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0}}>{toast}</motion.div>}</AnimatePresence>
    </div>
  </footer>
}

export default function App() {
  return <div id="home">
    <a className="skip" href="#main">Lewati navigasi</a>
    <Nav/>
    <main id="main">
      <Hero/>
      <Projects/>
      <About/>
      <Experience/>
    </main>
    <Contact/>
    <Cursor/>
  </div>
}
