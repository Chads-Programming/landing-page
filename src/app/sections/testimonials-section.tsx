import { BriefcaseBusiness, Quote } from 'lucide-react'
import Image from 'next/image'
import { AnimateInView } from '@/components/ui/animate-in-view'
import { cn } from '@/lib/utils'
import testimonials, { type Testimonial } from '@/testimonials'

const FEATURED_AUTHOR = 'Pablo Bartolomé Gallardo'

const Avatar = ({
  testimonial,
  size,
}: {
  testimonial: Testimonial
  size: number
}) => (
  <Image
    src={testimonial.image}
    alt={`Photo of ${testimonial.author}`}
    width={size}
    height={size}
    className="shrink-0 rounded-full object-cover"
    style={{ width: size, height: size }}
  />
)

const FirstJobBadge = () => (
  <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-900 px-2.5 py-1 text-xs font-bold text-zinc-300">
    <BriefcaseBusiness className="size-3.5 text-green-400" aria-hidden="true" />
    First dev job
  </span>
)

const PostCard = ({
  testimonial,
  className,
}: {
  testimonial: Testimonial
  className?: string
}) => (
  <figure
    className={cn(
      'm-0 flex h-full flex-col gap-5 rounded-2xl border border-zinc-800 bg-[#0C0C0E] p-6',
      className,
    )}
  >
    <figcaption className="flex items-center gap-3">
      <Avatar testimonial={testimonial} size={40} />
      <div className="min-w-0">
        <div className="truncate text-[15px] font-bold text-zinc-50">
          {testimonial.author}
        </div>
        <div className="truncate text-sm text-zinc-500">{testimonial.role}</div>
      </div>
    </figcaption>
    <blockquote className="m-0 grow text-base leading-relaxed text-zinc-300">
      {testimonial.text}
    </blockquote>
    {testimonial.firstJob && (
      <div>
        <FirstJobBadge />
      </div>
    )}
  </figure>
)

export const TestimonialsSection = () => {
  const featured =
    testimonials.find((t) => t.author === FEATURED_AUTHOR) ?? testimonials[0]
  const posts = testimonials.filter((t) => t !== featured)

  return (
    <section className="relative bg-black">
      <div className="mx-auto max-w-[1200px] px-6 py-24">
        <AnimateInView>
          <div className="mb-14 flex max-w-[640px] flex-col gap-4">
            <span className="font-mono text-sm text-green-400">
              {'// testimonials'}
            </span>
            <h2 className="m-0 text-[clamp(32px,4.5vw,52px)] leading-[1.02] font-bold tracking-[-2px] text-zinc-50 uppercase">
              From member to <span className="text-grad">first dev job</span>
            </h2>
          </div>
        </AnimateInView>

        <div className="grid gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <AnimateInView className="h-full">
            <figure className="m-0 flex h-full flex-col justify-between gap-10 rounded-3xl border border-zinc-800 bg-[#0C0C0E] p-8 sm:p-12">
              <Quote
                className="size-9 text-green-400"
                fill="currentColor"
                strokeWidth={0}
                aria-hidden="true"
              />
              <blockquote className="m-0 text-[clamp(26px,3vw,36px)] leading-[1.2] font-bold tracking-[-1px] text-zinc-50">
                “{featured.text}”
              </blockquote>
              <figcaption className="flex flex-wrap items-center gap-4">
                <Avatar testimonial={featured} size={52} />
                <div>
                  <div className="font-bold text-zinc-50">
                    {featured.author}
                  </div>
                  <div className="text-sm text-zinc-400">{featured.role}</div>
                </div>
                {featured.firstJob && (
                  <div className="sm:ml-auto">
                    <FirstJobBadge />
                  </div>
                )}
              </figcaption>
            </figure>
          </AnimateInView>

          <div className="grid gap-5 sm:grid-cols-2">
            {posts.map((testimonial, i) => {
              // An odd last card spans both columns so the grid stays symmetric.
              const isLoneLast =
                i === posts.length - 1 && posts.length % 2 === 1
              return (
                <AnimateInView
                  key={testimonial.author}
                  delay={Math.min(i, 5) * 0.06}
                  className={cn('h-full', isLoneLast && 'sm:col-span-2')}
                >
                  <PostCard testimonial={testimonial} />
                </AnimateInView>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
