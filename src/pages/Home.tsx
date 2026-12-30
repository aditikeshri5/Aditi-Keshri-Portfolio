import { useEffect } from 'react'
import About from '../components/About'
import Contact from '../components/Contact'
import { Experience, Leadership } from '../components/Experience'
import Hero from '../components/Hero'
import { Achievements, Education } from '../components/Milestones'
import Projects from '../components/Projects'
import Skills from '../components/Skills'

export default function Home() {
  useEffect(() => { document.title = 'Aditi Keshri | Software Engineering and AI/ML' }, [])
  return (
    <>
      <Hero /><About /><Skills /><Projects /><Experience /><Leadership /><Achievements /><Education /><Contact />
    </>
  )
}
