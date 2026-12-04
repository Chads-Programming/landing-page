import { HoldLinkButton } from '@/components/hold-link-button'
import SideRays from '@/components/ui/side-rays'
import { DISCORD_INVITE_URL, YOUTUBE_URL } from '@/consts'
import { Discord } from '@/icons/discord'
import { YouTube } from '@/icons/youtube'

export const CtaSection = () => {
  return (
    <section className="mx-auto max-w-[1200px] px-6 pt-24 pb-28">
      <div className="relative flex flex-col items-center gap-6 overflow-hidden rounded-3xl border border-zinc-800 bg-black px-[clamp(24px,6vw,80px)] py-[clamp(56px,8vw,112px)] text-center">
        <div className="absolute inset-0" aria-hidden="true">
          <SideRays
            origin="top-right"
            rayColor1="#4ADE80"
            rayColor2="#BBF7D0"
            intensity={2.4}
            spread={2.4}
          />
        </div>
        <h2 className="relative z-[2] m-0 text-[clamp(36px,5vw,60px)] leading-[1.02] font-bold tracking-[-2.5px] text-zinc-50 uppercase">
          Your next commit
          <br />
          <span className="text-grad">starts here</span>
        </h2>
        <p className="relative z-[2] m-0 max-w-[520px] text-lg leading-relaxed text-zinc-300">
          Say hi in #general, pick a project, and grow with developers who've
          got your back.
        </p>
        <div className="relative z-[2] flex flex-wrap justify-center gap-3.5">
          <HoldLinkButton
            url={DISCORD_INVITE_URL}
            size="lg"
            icon={<Discord className="size-5 [&_path]:fill-current" />}
            doneLabel="Opening Discord…"
          >
            Hold to join Discord
          </HoldLinkButton>
          <HoldLinkButton
            url={YOUTUBE_URL}
            variant="youtube"
            size="lg"
            icon={<YouTube className="size-5" />}
            doneLabel="Opening YouTube…"
          >
            Hold to watch on YouTube
          </HoldLinkButton>
        </div>
      </div>
    </section>
  )
}
