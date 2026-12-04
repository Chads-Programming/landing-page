import { SmoothScroll } from '@/components/smooth-scroll'
import { ColaboratorsSection } from './sections/colaborators-section'
import { CommunitySection } from './sections/commutity-section'
import { CtaSection } from './sections/cta-section'
import { HeroSection } from './sections/hero-section'
import { ProjectsSection } from './sections/projects-section'
import { Sponsorsection } from './sections/sponsor-section'
import { TestimonialsSection } from './sections/testimonials-section'

export default function DiscordLanding() {
  return (
    <SmoothScroll>
      <div className="min-h-screen bg-black">
        <HeroSection />
        <CommunitySection />
        <ColaboratorsSection />
        <ProjectsSection />
        <TestimonialsSection />
        <CtaSection />
        <Sponsorsection />
      </div>
    </SmoothScroll>
  )
}
