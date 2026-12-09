'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { HoldLinkButton } from '@/components/hold-link-button'
import BlackHole from '@/components/ui/black-hole'
import { DISCORD_INVITE_URL } from '@/consts'
import { Discord } from '@/icons/discord'

export const HeroSection = () => {
  const logoRef = useRef<HTMLImageElement>(null)

  return (
    <section className="relative flex min-h-svh items-center overflow-hidden bg-black">
      <div className="absolute inset-0" aria-hidden="true">
        <BlackHole anchorRef={logoRef} intensity={0.8} />
        {/* Keeps the headline readable where the light crosses it. */}
        <div className="absolute inset-0 bg-black/55 md:bg-transparent md:bg-linear-to-r md:from-black/90 md:via-black/70 md:via-45% md:to-transparent md:to-70%" />
      </div>
      <div className="relative mx-auto flex w-full max-w-300 flex-wrap items-center gap-16 px-6 py-24">
        <div className="relative z-2 flex min-w-0 flex-[1_1_520px] flex-col gap-7">
          <h1 className="m-0 text-[clamp(44px,6vw,76px)] leading-[0.98] font-bold tracking-[-3px] text-zinc-50 uppercase">
            Chads Programming
            <br />
            Discord Community
          </h1>
          <p className="m-0 max-w-140 text-xl leading-relaxed text-zinc-400">
            A Discord server for developers chasing their first job or their
            next project. Stuck on a bug at 2 a.m.? Post it in #general:
            someone's online 24/7. Then build open-source projects with other
            members and prep for interviews with people who already got hired.
          </p>
          <div className="flex flex-wrap items-center gap-3.5">
            <HoldLinkButton
              url={DISCORD_INVITE_URL}
              size="lg"
              icon={<Discord className="size-5 [&_path]:fill-current" />}
              doneLabel="Opening Discord…"
            >
              Hold to join Discord
            </HoldLinkButton>
          </div>
        </div>
        <div className="relative flex flex-[1_1_360px] justify-center">
          <Image
            ref={logoRef}
            src="/chadprogramming.webp"
            width={400}
            height={400}
            priority
            draggable={false}
            alt="Chads Programming mascot: a bearded developer in a hoodie in front of green code rain"
            className="relative z-1 aspect-square w-[min(100%,400px)] rounded-full object-cover"
          />
        </div>
      </div>
    </section>
  )
}
