import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Experience } from "@/components/experience"
import { Skills } from "@/components/skills"
import { Education } from "@/components/education"
import { Contact } from "@/components/contact"

export default function Home() {
  return (
    <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 lg:flex lg:gap-20 lg:px-24 lg:py-0">
      <div className="lg:flex lg:w-2/5 lg:max-w-md">
        <Hero />
      </div>
      <main className="lg:w-3/5 lg:py-24">
        <About />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>
    </div>
  )
}
