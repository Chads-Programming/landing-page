import { AnimateInView } from '@/components/ui/animate-in-view'
import sponsors from '@/sponsors'

export const Sponsorsection = () => {
  return (
    <section className="relative bg-black">
      <AnimateInView>
        <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-6 px-6 py-16 text-center md:flex-row md:justify-between md:gap-10 md:text-left">
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-sm text-green-400">
              {'// sponsors'}
            </span>
            <span className="text-base text-zinc-500">
              Companies that support our community
            </span>
          </div>
          <ul className="m-0 flex list-none flex-wrap items-center justify-center gap-x-10 gap-y-3 p-0">
            {sponsors.map((sponsor) => (
              <li key={sponsor.name}>
                <a
                  href={sponsor.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-lg font-bold tracking-tight text-zinc-400 transition-colors hover:text-zinc-50"
                >
                  {sponsor.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </AnimateInView>
    </section>
  )
}
