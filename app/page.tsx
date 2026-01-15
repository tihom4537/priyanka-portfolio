import Hero from '@/components/Hero'
import About from '@/components/About'
import Education from '@/components/Education'
import TeachingExperience from '@/components/TeachingExperience'
import Publications from '@/components/Publications'
import Books from '@/components/Books'
import ResearchSupervision from '@/components/ResearchSupervision'
import Patents from '@/components/Patents'
import Honors from '@/components/Honors'
import Contact from '@/components/Contact'

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Education />
      <TeachingExperience />
      <Publications />
      <Books />
      <ResearchSupervision />
      <Patents />
      <Honors />
      <Contact />
    </>
  )
}

