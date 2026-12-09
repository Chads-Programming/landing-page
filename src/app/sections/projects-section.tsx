import type { CSSProperties } from 'react'
import { LangIcon } from '@/components/ui/lang-icon'
import SpotlightCard from '@/components/ui/spotlight-card'
import { GITHUB_ORG_URL } from '@/consts'
import { getOrganizationRepositories } from '@/server/github/get-org-repository'

const MIN_STARS = 3

const CARD_SURFACE = { '--spotlight-card-surface': '#0C0C0E' } as CSSProperties

export const ProjectsSection = async () => {
  const projects = await getOrganizationRepositories().then((repos) =>
    repos
      .filter((repo) => repo.stargazersCount >= MIN_STARS && !repo.archived)
      .sort((a, b) => b.stargazersCount - a.stargazersCount),
  )

  return (
    <section className="relative bg-black">
      <div className="mx-auto max-w-[1200px] px-6 py-24">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div className="flex max-w-[620px] flex-col gap-4">
            <span className="font-mono text-sm text-green-400">
              {'// featured projects'}
            </span>
            <h2 className="m-0 text-[clamp(32px,4.5vw,52px)] leading-[1.02] font-bold tracking-[-2px] text-zinc-50 uppercase">
              Built by the community
            </h2>
            <p className="m-0 text-lg leading-relaxed text-zinc-400">
              Open source, maintained by members. Pick one and send your first
              PR.
            </p>
          </div>
          <a
            href={GITHUB_ORG_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 text-base text-zinc-300 transition-colors hover:text-zinc-50"
          >
            See all on GitHub
            <span className="font-mono" aria-hidden="true">
              ↗
            </span>
          </a>
        </div>

        <ul className="m-0 flex list-none flex-wrap justify-center gap-5 p-0">
          {projects.map((project) => (
            <li
              key={project.fullname}
              className="w-full md:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]"
            >
              <div className="h-full">
                <a
                  href={project.htmlUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group block h-full rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-400"
                >
                  <SpotlightCard
                    className="flex h-full flex-col gap-4 p-7"
                    style={CARD_SURFACE}
                    spotlightColor="#BBF7D0"
                    intensity={0.12}
                    borderGlow={0.7}
                  >
                    <h3 className="m-0 font-mono text-[17px] font-semibold break-words text-zinc-50">
                      {project.name}
                    </h3>
                    <div className="grow">
                      <p
                        className="m-0 line-clamp-4 text-base leading-relaxed text-zinc-400"
                        title={project.description ?? undefined}
                      >
                        {project.description}
                      </p>
                    </div>
                    {project.languages.length > 0 && (
                      <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                        {project.languages.map((lang) => (
                          <li
                            key={lang}
                            className="inline-flex items-center gap-1.5 rounded-md border border-zinc-800 bg-zinc-900 py-1 pr-2.5 pl-1.5 font-mono text-xs text-zinc-300 [&_svg]:size-4 [&_svg]:grayscale [&_svg]:brightness-125"
                          >
                            <LangIcon lang={lang} />
                            {lang}
                          </li>
                        ))}
                      </ul>
                    )}
                    <div className="flex items-baseline justify-between gap-3 border-t border-zinc-800/80 pt-4">
                      <span className="inline-flex items-center gap-1.5 text-[15px] text-zinc-300 transition-colors group-hover:text-zinc-50">
                        View on GitHub
                        <span className="font-mono" aria-hidden="true">
                          ↗
                        </span>
                      </span>
                      <span className="font-mono text-xs text-zinc-500">
                        <span className="text-zinc-300 tabular-nums">
                          {project.stargazersCount}
                        </span>{' '}
                        stars
                      </span>
                    </div>
                  </SpotlightCard>
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
