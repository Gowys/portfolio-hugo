import { useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { publicAsset } from '../utils/publicAsset'

function Stamp() {
  const edge = Array.from({length:88},(_,i)=>{
    const r=i%2?91:98
    const a=2*Math.PI*i/88
    return [100+r*Math.cos(a),100+r*Math.sin(a)].join(',')
  }).join(' ')
  return <svg className="stamp" viewBox="0 0 200 200" role="img" aria-label="Open to work">
    <polygon points={edge} fill="#ffdc47"/>
    <defs><path id="ring" d="M 100 100 m -64 0 a 64 64 0 1 1 128 0 a 64 64 0 1 1 -128 0"/></defs>
    <circle cx="100" cy="100" r="54" fill="none" stroke="currentColor" strokeWidth="2.5"/>
    <g className="stamp-type">
      <text fill="currentColor" textLength="402" fontSize="17.5" letterSpacing="1.3" fontWeight="900"><textPath href="#ring" textLength="402">OPEN TO WORK ✦ OPEN TO WORK ✦ </textPath></text>
    </g>
    <g transform="rotate(-14 100 100)" fill="none" stroke="currentColor" strokeWidth="5.5" strokeLinecap="round">
      <path d="M64 91Q98 54 136 91" strokeWidth="0"/>
      <circle cx="80" cy="90" r="17"/><circle cx="120" cy="90" r="17"/>
      <path d="M97 88h6M80 87v6M120 87v6M75 117Q98 146 125 116M71 120l7-6M121 113l7 6"/>
    </g>
  </svg>
}

export default function Portrait(){
  const [color,setColor]=useState(false)
  const {scrollY} = useScroll()
  const slow=useTransform(scrollY,[0,700],[0,-41])
  const fast=useTransform(scrollY,[0,700],[0,38])
  const reduce=useReducedMotion()
  return <div className="portrait">
    <div className="photo-stack">
      <button className="print" aria-pressed={color} onClick={()=>setColor(!color)}
        aria-label="Tampilkan foto berwarna" title="Klik untuk mengganti warna foto">
        <img src={publicAsset('hugo.jpeg')} width="1280" height="1280" alt="Hugo Abigael memakai kacamata dan kemeja bergaris" fetchPriority="high"/>
      </button>
      <div className="tape" aria-hidden="true"/>
      <svg className="rays" aria-hidden="true" viewBox="0 0 120 115"><path d="M56 87Q26 75 6 79M70 60Q40 29 29 26M92 43L84 6"/></svg>
      <motion.div className="stamp-wrap" style={{y:reduce?0:slow}}><Stamp/></motion.div>
    </div>
    <motion.div className="city" style={{y:reduce?0:fast}}>
      <svg viewBox="0 0 94 70" aria-hidden="true"><path d="M90 57Q17 65 14 10M3 30L14 9L34 26"/></svg>
      Bandung, ID
    </motion.div>
    <motion.div className="doodle" style={{y:reduce?0:slow}} aria-hidden="true">
      <svg viewBox="0 0 100 122"><path d="M43 8Q49 53 84 52Q47 58 48 101Q39 61 6 58Q43 51 43 8ZM81 83L85 97L97 99L85 103L83 116L80 102L68 100L79 97Z"/></svg>
    </motion.div>
  </div>
}
