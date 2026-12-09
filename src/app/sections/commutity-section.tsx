import { HoldLinkButton } from '@/components/hold-link-button'
import { MembersMosaic } from '@/components/members-mosaic'
import { SpecularLinkButton } from '@/components/specular-link-button'
import { GITHUB_ORG_URL, YOUTUBE_URL } from '@/consts'
import { Github } from '@/icons/github'
import { YouTube } from '@/icons/youtube'

export const CommunitySection = () => {
  return (
    <section className="relative flex min-h-svh items-center overflow-hidden bg-black">
      <div className="mx-auto grid w-full max-w-[1200px] items-center gap-12 px-6 py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="flex flex-col gap-6 text-center lg:text-left">
          <div className="flex flex-col gap-4">
            <span className="font-mono text-sm text-green-400">
              {'// why join'}
            </span>
            <h2 className="m-0 text-[clamp(32px,4.5vw,52px)] leading-[1.02] font-bold tracking-[-2px] text-zinc-50 uppercase">
              Real projects, real people
            </h2>
          </div>
          <p className="m-0 text-lg leading-relaxed text-zinc-400 lg:max-w-[460px]">
            Members build open-source projects together on our GitHub, so you
            can send your first pull request this week, and share what they
            learn on our YouTube channel.
          </p>
          <div className="flex flex-wrap justify-center gap-3.5 lg:justify-start">
            <SpecularLinkButton url={GITHUB_ORG_URL}>
              <Github className="size-5" />
              Contribute on GitHub
            </SpecularLinkButton>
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
        <MembersMosaic />
      </div>
    </section>
  )
}
