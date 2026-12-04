import Image from 'next/image'
import { HoldLinkButton } from '@/components/hold-link-button'
import { SpecularLinkButton } from '@/components/specular-link-button'
import SideRays from '@/components/ui/side-rays'
import { DISCORD_INVITE_URL, GITHUB_ORG_URL } from '@/consts'
import { Discord } from '@/icons/discord'
import { Github } from '@/icons/github'

export const HeroSection = () => {
  return (
    <section className="relative flex min-h-svh items-center overflow-hidden border-b border-zinc-900 bg-black">
      <div className="absolute inset-0" aria-hidden="true">
        <SideRays
          origin="top-right"
          rayColor1="#4ADE80"
          rayColor2="#BBF7D0"
          intensity={2.4}
          spread={2.4}
        />
        <div className="absolute inset-0 bg-black/50 md:hidden" />
      </div>
      <div className="relative mx-auto flex w-full max-w-[1200px] flex-wrap items-center gap-16 px-6 py-24">
        <div className="relative z-[2] flex min-w-0 flex-[1_1_520px] flex-col gap-7">
          <h1 className="m-0 text-[clamp(44px,6vw,76px)] leading-[0.98] font-bold tracking-[-3px] text-zinc-50 uppercase">
            Chads <span className="text-grad">Programming</span>
            <br />
            <span className="text-grad">Discord</span> Community
          </h1>
          <p className="m-0 max-w-[560px] text-xl leading-relaxed text-zinc-400">
            Join our 24/7 active community of passionate developers and tech
            enthusiasts. Share knowledge, collaborate on projects, and grow
            together.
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
            <SpecularLinkButton url={GITHUB_ORG_URL}>
              <Github className="size-5" />
              View on GitHub
            </SpecularLinkButton>
          </div>
        </div>
        <div className="relative flex flex-[1_1_360px] justify-center">
          <Image
            src="/chadprogramming.webp"
            width={400}
            height={400}
            priority
            draggable={false}
            alt="Chads Programming mascot: a bearded developer in a hoodie in front of green code rain"
            className="logo-ring relative z-[1] aspect-square w-[min(100%,400px)] rounded-full object-cover"
          />
        </div>
      </div>
    </section>
  )
}
