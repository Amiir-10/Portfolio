import { Hero } from '@/components/sections/Hero'
import { About } from '@/components/sections/About'
import { Skills } from '@/components/sections/Skills'
import { Projects } from '@/components/sections/Projects'
import { Contact } from '@/components/sections/Contact'
import { Footer } from '@/components/layout/Footer'
import { StarField } from '@/components/ui/StarField'

export default function Home() {
  return (
    <main>
      <div className="relative overflow-visible">
        <StarField style={{ height: 'calc(100% + 200px)' }} />
        <Hero />
      </div>
      <About />
      <Skills />
      <Projects />
      <div className="relative">
        <StarField />
        <Contact />
      </div>
      <Footer />
    </main>
  )
}
