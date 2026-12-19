import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ArrowDown, ArrowLeft, ArrowRight, X, Pause, Play, Search, Minus, Plus, Link } from 'lucide-react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import Example from './Examples'
import { projects, highlights, references } from '../data/projects'
import { Reveal } from './Effects'
import Tools from './Tools'

const route = id => '#karya/' + id
const findProject = () => projects.find(p=>route(p.id)===location.hash)
const categories = ['Semua','Web','Desain','Analisis','Data','Aplikasi','Riset']
const labels = { situation:'Konteks',task:'Peran saya',action:'Cara kerjanya',result:'Hasil & catatan' }

function Feature({project, index, onOpen, paused}) {
  const ref = useRef(null)
  const active = useInView(ref,{margin:'75px'})
  return <Reveal>
    <article className="project" ref={ref} style={{'--tint':project.color}}>
      <div className={'strip '+(paused || !active ? 'paused':'')}>
        <div className={'runway '+(index%2 ? 'reverse':'')}>
          {[0,1].map(copy => <div key={copy} className="film" aria-hidden="true">
            {project.images.map((image,i) => <button key={image.src} type="button"
              tabIndex={-1} data-project onClick={()=>onOpen(project,i)}>
              <img loading="lazy" decoding="async" src={image.src} alt="" width="800" height="500"/>
            </button>)}
          </div>)}
        </div>
      </div>
      <button type="button" data-project className="project-title" onClick={() => onOpen(project)}>
        <span className="eyebrow">{project.context} &nbsp;/&nbsp; {project.year}</span>
        <span className="project-name">{project.title}<ArrowUpRight/></span>
        <span className="lead-in">{project.intro}</span>
      </button>
    </article>
  </Reveal>
}

function Archive({onOpen}) {
  const [query,setQuery]=useState('')
  const [filter,setFilter]=useState('Semua')
  const [all,setAll]=useState(false)
  const input=query.trim().toLowerCase()
  const results=projects.filter(p=>{
    const group=filter==='Aplikasi' ? ['Mobile','Aplikasi'].includes(p.category) : filter===p.category
    return (filter==='Semua'||group) && [p.title,p.category,p.context,p.role,p.year,...p.tools,p.intro,...Object.values(p.star)].join(' ').toLowerCase().includes(input)
  })
  const preview=!input && filter==='Semua'
  const rows=all||!preview ? results : results.filter(p=>!highlights.includes(p)).slice(0,7)
  function reset(){setQuery('');setFilter('Semua');setAll(false)}
  function expand(){
    document.getElementById('archive').scrollIntoView()
    setAll(!all)
  }
  return <section className="archive wrap section" id="archive">
    <Reveal className="section-heading">
      <h2>Arsip karya<sup>({projects.length})</sup></h2>
      <label className="search"><Search size={20}/><input type="search" aria-label="Cari karya" value={query}
        placeholder="Cari judul, tahun, atau tool" onChange={e=>setQuery(e.target.value)}/></label>
    </Reveal>
    <div className="filters">
      {categories.map(name=><button key={name} aria-pressed={name===filter} onClick={()=>setFilter(name)}>{name}</button>)}
    </div>
    <span className="sr-only" role="status">{results.length} karya ditemukan</span>
    <ul>
      {rows.map(p=><li key={p.id}>
        <button className="entry" onClick={()=>onOpen(p)} data-project>
          <span className="year">{p.year || '—'}</span>
          <span className="entry-name">{p.title}<span>{p.intro}</span></span>
          <span className="domain">{p.category}</span><ArrowUpRight/>
        </button>
      </li>)}
    </ul>
    {!rows.length && <div className="empty">Belum ada yang cocok. <button onClick={reset}>Hapus filter</button></div>}
    {preview && results.length>7 && <button className="btn outline expand" onClick={expand} aria-expanded={all}>
      {all?'Ringkas arsip':'Lihat semua '+results.length+' karya'} {all?<Minus/>:<Plus/>}
    </button>}
  </section>
}

function Gallery({images,start}) {
  const [current,setCurrent]=useState(start)
  const reduce=useReducedMotion()
  const step = n => setCurrent(prev=>(prev+n+images.length)%images.length)
  useEffect(()=>{
    if(images.length<2) return
    const key=e=>{
      if(e.key==='ArrowRight') step(1)
      if(e.key==='ArrowLeft') step(-1)
    }
    document.addEventListener('keydown',key)
    return ()=>document.removeEventListener('keydown',key)
  },[images])
  return <figure>
    <div className="gallery">
      <motion.img key={current} initial={{opacity:reduce?1:.45}} animate={{opacity:1}} src={images[current].src} alt={images[current].alt} width="800" height="500"/>
    </div>
    <figcaption className="gallery-nav">
      {images.length>1 && <button className="icon" aria-label="Gambar sebelumnya" onClick={()=>step(-1)}><ArrowLeft/></button>}
      <span aria-live="polite">{current+1}/{images.length} · {images[current].alt}</span>
      {images.length>1 && <button className="icon" aria-label="Gambar berikutnya" onClick={()=>step(1)}><ArrowRight/></button>}
    </figcaption>
  </figure>
}

function ProjectDialog({selected,close,open}) {
  const {project:p,start}=selected
  const dialog = useRef(null)
  const reduce=useReducedMotion()
  const [share,setShare]=useState('')
  const next=projects[(projects.indexOf(p)+1)%projects.length]
  useEffect(()=>{
    const node=dialog.current
    const trigger=document.activeElement
    const original=document.body.style.overflow
    document.body.style.overflow='hidden'
    node.showModal()
    return ()=>{
      node.close()
      document.body.style.overflow=original
      trigger?.focus({preventScroll:true})
    }
  },[])
  useEffect(()=>{
    dialog.current.scrollTop=0
    dialog.current.querySelector('.close').focus({preventScroll:true})
    setShare('')
  },[p])
  async function copyLink(){
    try {await navigator.clipboard.writeText(location.href);setShare('Tautan tersalin')}
    catch {setShare('Salin tautan dari bilah alamat')}
  }
  return <dialog ref={dialog} aria-labelledby="detail-title" onCancel={e=>{e.preventDefault();close()}}
    onClick={e=>{if(e.target===e.currentTarget) close()}}>
    <motion.div className="detail" style={{'--tint':p.color}}
      initial={reduce ? false : {opacity:0,y:34,scale:.97}} animate={{opacity:1,y:0,scale:1}}
      exit={{opacity:0,y:reduce?0:20}} transition={{type:'spring',stiffness:360,damping:30}}>
      <div className="dialog-head">
        <button className="text-link" onClick={copyLink}><Link size={16}/><span aria-live="polite">{share||'Salin tautan'}</span></button>
        <button className="icon close" aria-label="Tutup detail" onClick={close}><X/></button>
      </div>
      <div className="detail-content">
        <p className="eyebrow">{p.context}{p.year?' / '+p.year:''}</p>
        <h2 id="detail-title">{p.title}</h2>
        <p className="lead">{p.intro}</p>
        <p className="credit">{p.role}</p>
        <Tools list={p.tools}/>
        {!!p.images.length && <Gallery key={p.id} images={p.images} start={start}/>}
        <dl className="star">
          {Object.entries(p.star).map(([label,text])=><div key={label}>
            <dt><span aria-hidden="true">{label.charAt(0)}</span>{labels[label]}</dt><dd>{text}</dd>
          </div>)}
        </dl>
        <Example id={p.id}/>
        {references[p.id] && <p className="source-note">{references[p.id]}</p>}
        {p.note && <p className="note">{p.note}</p>}
        <div className="sources">
          {p.links.map(link=><a className="text-link" key={link.url} href={link.url} target="_blank" rel="noreferrer">{link.label}<ArrowUpRight size={16}/></a>)}
          {!p.links.length && <a className="text-link" href={'mailto:hugoestowork@gmail.com?subject='+encodeURIComponent(p.title)}>Bahas proyek ini <ArrowUpRight size={16}/></a>}
        </div>
        <button className="next" onClick={()=>open(next,0,true)}>Berikutnya <strong>{next.title}</strong> <ArrowRight/></button>
      </div>
    </motion.div>
  </dialog>
}

function byHash(){
  const project=findProject()
  return project ? {project,start:0} : null
}

export default function Projects() {
  const [selected,setSelected] = useState(byHash)
  const [paused,setPaused] = useState(false)
  const reduce = useReducedMotion()
  useEffect(()=>{
    const sync=()=>setSelected(byHash())
    window.addEventListener('hashchange',sync)
    return ()=>window.removeEventListener('hashchange',sync)
  },[])
  function open(project,start=0,replace=false){
    if(replace) history.replaceState(history.state,'',route(project.id))
    else history.pushState({fromPortfolio:true},'',route(project.id))
    setSelected({project,start})
  }
  function close(){
    if(history.state?.fromPortfolio) history.back()
    else {
      history.replaceState(null,'',location.pathname+location.search)
      setSelected(null)
    }
  }
  return <>
    <section id="projects" className="section wrap showcase">
      <Reveal className="section-heading">
        <h2>Karya pilihan<span>.</span></h2>
        <div className="actions">
          {!reduce && <button className="icon" aria-label={paused?'Putar galeri':'Jeda galeri'} onClick={()=>setPaused(!paused)}>
            {paused ? <Play/> : <Pause/>}</button>}
          <a href="#archive" className="text-link">Semua karya ({projects.length}) <ArrowDown size={17}/></a>
        </div>
      </Reveal>
      <div className="features">
        {highlights.map((project,index)=><Feature project={project} key={project.id} index={index}
          paused={paused || !!selected} onOpen={open}/>)}
      </div>
    </section>
    <Archive onOpen={open}/>
    <AnimatePresence>{selected && <ProjectDialog selected={selected} close={close} open={open}/>}</AnimatePresence>
  </>
}