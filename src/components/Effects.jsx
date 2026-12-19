import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring } from 'framer-motion'

export function Reveal({children, className=''}) {
  const reduce = useReducedMotion()
  return <motion.div className={className} initial={reduce ? false : {opacity:0,y:26}}
    whileInView={{opacity:1,y:0}} viewport={{once:true,amount:'some'}}
    transition={{type:'spring',stiffness:130,damping:22}}>{children}</motion.div>
}

export function Progress() {
  const {scrollYProgress} = useScroll()
  return <motion.div className="progress" style={{scaleX:scrollYProgress}} aria-hidden="true"/>
}

export function Cursor() {
  const x = useMotionValue(-90), y = useMotionValue(-90)
  const physics = {stiffness:510,damping:32,mass:0.55}
  const left = useSpring(x,physics), top = useSpring(y,physics)
  const [mode, setMode] = useState('hidden')
  const reduce = useReducedMotion()
  useEffect(() => {
    const fine = matchMedia('(hover:hover) and (pointer:fine)')
    if (reduce) return
    const hide = () => setMode('hidden')
    function follow(e) {
      if (!fine.matches || e.pointerType !== 'mouse') return hide()
      x.set(e.clientX)
      y.set(e.clientY)
      const target = e.target
      setMode(target.closest('dialog') ? 'hidden' : target.closest('[data-project]') ? 'project' :
        target.closest('button, a') ? 'link' : 'dot')
    }
    window.addEventListener('pointermove',follow,{passive:true})
    document.documentElement.addEventListener('pointerleave',hide)
    window.addEventListener('blur',hide)
    window.addEventListener('scroll',hide,{passive:true})
    return () => {
      window.removeEventListener('pointermove',follow)
      document.documentElement.removeEventListener('pointerleave',hide)
      window.removeEventListener('blur',hide)
      window.removeEventListener('scroll',hide)
    }
  },[reduce,x,y])
  if (reduce) return null
  return <motion.div aria-hidden="true" className="pointer-follower" style={{x:left,y:top}}>
    <div className={'cursor-shape cursor-'+mode}>{mode === 'project' && 'Baca ↗'}</div>
  </motion.div>
}
