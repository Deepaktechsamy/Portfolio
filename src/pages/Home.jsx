import Hero from '../components/Hero'
import SocialProof from '../components/SocialProof'
import About from '../components/About'
import Services from '../components/Services'
import Projects from '../components/Projects'
import CaseStudy from '../components/CaseStudy'
import WhyChooseMe from '../components/WhyChooseMe'
import Process from '../components/Process'
import TechStack from '../components/TechStack'
import Achievements from '../components/Achievements'
import Testimonials from '../components/Testimonials'
import FAQ from '../components/FAQ'
import CTA from '../components/CTA'
import Contact from '../components/Contact'

/**
 * Section order is the sales argument, in order:
 * hook → credibility → who → what → proof → how → capability → trust → ask.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <SocialProof />
      <About />
      <Services />
      <Projects />
      <CaseStudy />
      <WhyChooseMe />
      <Process />
      <TechStack />
      <Achievements />
      <Testimonials />
      <FAQ />
      <CTA />
      <Contact />
    </>
  )
}
