import { createFileRoute } from '@tanstack/react-router'
import { seoHead, siteDescription, siteTitle } from '~/lib/seo'
import { AboutIntroSection } from './-components/about-intro'
import { AiWorkflowSection } from './-components/ai-workflow-section'
import { CareerSection } from './-components/career-section'
import { ContactCtaSection } from './-components/contact-cta-section'
import { FeaturedProjectSection } from './-components/featured-project-section'
import { FocusStrip } from './-components/focus-strip'
import { HeroSection } from './-components/hero-section'
import { SkillsInterestsSection } from './-components/skills-interests-section'

export const Route = createFileRoute('/')({
  head: () =>
    seoHead({
      title: siteTitle,
      description: siteDescription,
      path: '/',
    }),
  component: HomePage,
})

function HomePage() {
  return (
    <main>
      <HeroSection />
      <div className="page-shell">
        <FocusStrip />
      </div>
      <FeaturedProjectSection />
      <AboutIntroSection />
      <CareerSection />
      <AiWorkflowSection />
      <SkillsInterestsSection />
      <ContactCtaSection />
    </main>
  )
}
