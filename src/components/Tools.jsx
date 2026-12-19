import { SiNextdotjs, SiTypescript, SiFastapi, SiReact, SiVuedotjs, SiPhp, SiLaravel, SiJavascript, SiMysql, SiFigma, SiPostman, SiJira, SiGit, SiPython, SiOdoo, SiHtml5, SiCss, SiFlutter, SiDart, SiFirebase, SiBitbucket } from 'react-icons/si'
import { Network, Database, Workflow, Users, Accessibility, ListChecks, PanelsTopLeft, PenTool, MousePointerClick } from 'lucide-react'

const icons = {
  React:[SiReact,'#009dc1'], 'Vue.js':[SiVuedotjs,'#189c72'], PHP:[SiPhp,'#6165a8'],
  Laravel:[SiLaravel,'#ef3827'], JavaScript:[SiJavascript,'#d8ab00'], MySQL:[SiMysql,'#00618a'],
  Figma:[SiFigma,'#9943ec'], Postman:[SiPostman,'#ff612d'], Jira:[SiJira,'#1464ed'],
  Git:[SiGit,'#ed4d30'], Python:[SiPython,'#3372ab'], Odoo:[SiOdoo,'#8b517d'],
  HTML:[SiHtml5,'#e44a25'],CSS:[SiCss,'#663399'],Flutter:[SiFlutter,'#009adb'],
  Dart:[SiDart,'#0855a1'],Firebase:[SiFirebase,'#f07400'],Bitbucket:[SiBitbucket,'#0052cc'],
  'Next.js':[SiNextdotjs],TypeScript:[SiTypescript,'#2167ac'],FastAPI:[SiFastapi,'#008373'],
  'REST API':[Network], BPMN:[Workflow], ERD:[Database], UCD:[Users],
  'WCAG 2.1':[Accessibility],'Evaluasi Heuristik':[ListChecks],'UI/UX':[PenTool],
  Wireframe:[PanelsTopLeft],Prototype:[MousePointerClick],
}
const skills = Object.keys(icons).slice(0,12)

export default function Tools({list = skills}) {
  return <ul className={list === skills ? 'tools-grid' : 'flex flex-wrap gap-2'}>
    {list.map(tool => {
      const [Icon,color] = icons[tool] || [PenTool]
      return <li key={tool} className="tool"><Icon color={color} aria-hidden="true"/>{tool}</li>
    })}
  </ul>
}
