import { motion, useReducedMotion } from 'motion/react'
import { profile } from '~/data/portfolio'
import { Reveal } from '~/components/reveal'

export function AboutIntroSection() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      id="about"
      className="scroll-mt-[76px] max-md:overflow-x-clip section bg-[rgb(255_255_255/52%)]"
      aria-labelledby="about-title"
    >
      <div className="page-shell grid grid-cols-[minmax(280px,0.72fr)_minmax(0,1.28fr)] items-center gap-[90px] max-lg:gap-[50px] max-md:grid-cols-1 max-md:gap-8">
        <Reveal className="relative max-w-[420px] -rotate-2 rounded-[26px] border border-[var(--line)] bg-[var(--surface-strong)] p-[13px] shadow-[0_24px_70px_rgb(63_48_13/12%)] after:absolute after:right-[-7px] after:bottom-[18%] after:size-4 after:rotate-45 after:bg-[var(--gold)] after:content-[''] max-md:w-[min(100%,360px)] max-md:justify-self-center">
          <img
            className="block h-auto w-full rounded-[17px] saturate-[0.88] contrast-[1.03]"
            src="/avatar.jpg"
            alt="Nguyễn Viết Hòa"
            width="592"
            height="620"
            loading="lazy"
          />
          <motion.img
            className="absolute right-[-34px] bottom-[-34px] max-md:right-0 size-[116px] rotate-4 rounded-[28px] border border-[rgb(23_35_60/8%)] bg-[var(--surface-strong)] object-contain p-[18px] shadow-[0_18px_44px_rgb(23_35_60/16%)]"
            initial={
              reduceMotion ? false : { opacity: 0, rotate: -180, scale: 0.35 }
            }
            whileInView={{
              opacity: 1,
              rotate: 0,
              scale: 1,
            }}
            viewport={{ once: true, amount: 0.5 }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : {
                    delay: 0.1,
                    duration: 0.55,
                    ease: 'easeInOut',
                    opacity: { delay: 0.1, duration: 0.12 },
                  }
            }
            src="/logo_main.png"
            alt=""
            width="627"
            height="627"
            loading="lazy"
          />
        </Reveal>
        <div>
          <Reveal delay={0.08}>
            <p className="eyebrow">About me</p>
            <h2 id="about-title">
              Curious by default. Intentional in execution.
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="max-w-[650px] text-[1.12rem] leading-[1.8] text-[var(--ink-soft)]">
              I’m Nguyễn Viết Hòa (Noah), a Full-Stack Developer based in Ho Chi
              Minh City with 2+ years of experience building web and mobile
              features with TypeScript, React, Next.js, TanStack Start, and
              React Native (Expo). My work at HouseNow spans property discovery
              and tools for real estate agents.
            </p>
            <p className="max-w-[650px] text-[1.12rem] leading-[1.8] text-[var(--ink-soft)]">
              With a Computer Science background, I enjoy understanding how a
              product works and turning complex workflows into clear interfaces.
              Alongside frontend development, I contribute to backend APIs and
              data-access workflows using oRPC, Prisma, Kysely, and SQL.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <dl className="mt-[34px] grid grid-cols-2 gap-[18px] max-md:grid-cols-1">
              <div className="border-t border-(--line) pt-4">
                <dt className="mb-[5px] text-xs font-bold tracking-[0.12em] text-[var(--primary-dark)] uppercase md:text-sm">
                  Based in
                </dt>
                <dd className="m-0 [font-family:var(--display)] font-semibold">
                  {profile.location}
                </dd>
              </div>
              <div className="border-t border-(--line) pt-4">
                <dt className="mb-[5px] text-xs font-bold tracking-[0.12em] text-[var(--primary-dark)] uppercase md:text-sm">
                  Focus
                </dt>
                <dd className="m-0 [font-family:var(--display)] font-semibold">
                  Software development & product UI
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
