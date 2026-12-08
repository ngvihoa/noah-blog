import { Reveal } from '~/components/reveal'

export function AiWorkflowSection() {
  return (
    <section
      id="how-i-work"
      className="section scroll-mt-[76px]"
      aria-labelledby="how-i-work-title"
    >
      <div className="page-shell">
        <Reveal className="section-heading">
          <div>
            <p className="eyebrow">How I work with AI</p>
            <h2 id="how-i-work-title">I steer. Agents build.</h2>
            <p className="m-0 text-[var(--ink-soft)]">
              I approve the spec, plan, and release. Agents draft, build, and
              verify.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <iframe
            title="Interactive AI workflow"
            src="/images/ai-workflow-viewer.html?theme=light&motion=live"
            className="block h-[520px] w-full rounded-2xl border-0 lg:h-[560px]"
            loading="lazy"
          />
        </Reveal>
      </div>
    </section>
  )
}
