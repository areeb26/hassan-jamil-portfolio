import SiteHeader from './components/SiteHeader'
import HeroSection from './sections/HeroSection'
import MarqueeSection from './sections/MarqueeSection'
import AboutSection from './sections/AboutSection'
import ServicesSection from './sections/ServicesSection'
import ProjectsSection from './sections/ProjectsSection'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <SiteHeader />
      <main className="overflow-x-clip bg-[var(--color-paper)] font-[family-name:var(--font-body)]">
        <HeroSection />
        <MarqueeSection />
        <AboutSection />
        <ServicesSection />
        <ProjectsSection />
        <Footer />
      </main>
    </>
  )
}
