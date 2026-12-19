import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'framer-motion'
import '@fontsource/anton/latin-400.css'
import '@fontsource-variable/dm-sans/index.css'
import '@fontsource-variable/caveat/index.css'
import './styles.css'
import './responsive.css'
import App from './App'

createRoot(document.getElementById('root')).render(
  <MotionConfig reducedMotion="user"><App /></MotionConfig>
)