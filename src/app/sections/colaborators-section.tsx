import { MemberAvatar } from '@/components/member-avatar'
import { AnimateInView } from '@/components/ui/animate-in-view'
import BorderGlow from '@/components/ui/border-glow'
import { filterHallOfFameMembers } from '@/server/discord/filters'
import { getServerMembers } from '@/server/discord/get-server-members'
import { getMemberAvatarUrl, getMemberName } from '@/server/discord/helpers'

const MAX_LIMIT = 500

export const ColaboratorsSection = async () => {
  const members = await getServerMembers({ limit: MAX_LIMIT })
    .then(filterHallOfFameMembers)
    .then((members) =>
      members
        .map((member) => ({
          id: member.user.id,
          name: getMemberName(member),
          avatar: getMemberAvatarUrl(member, 256),
        }))
        .sort((a, b) =>
          a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }),
        ),
    )

  return (
    <section className="relative bg-black">
      <div className="mx-auto max-w-[1200px] px-6 py-24">
        <AnimateInView>
          <div className="mx-auto mb-14 flex max-w-[640px] flex-col items-center gap-4 text-center">
            <span className="font-mono text-sm text-green-400">
              {`// ${members.length} members in the Hall of Fame`}
            </span>
            <h2 className="m-0 text-[clamp(32px,4.5vw,52px)] leading-[1.02] font-bold tracking-[-2px] text-zinc-50 uppercase">
              The people who <span className="text-grad">keep it running</span>
            </h2>
            <p className="m-0 text-lg leading-relaxed text-zinc-400">
              Meet our distinguished members who have made significant
              contributions to our community.
            </p>
          </div>
        </AnimateInView>

        <ul className="m-0 flex list-none flex-wrap justify-center gap-3 p-0 sm:gap-5">
          {members.map((member, i) => (
            <li
              key={member.id}
              className="w-[calc((100%-1.5rem)/3)] sm:w-[calc((100%-3.75rem)/4)] lg:w-[calc((100%-6.25rem)/6)]"
            >
              <AnimateInView delay={Math.min(i, 12) * 0.04} className="h-full">
                <BorderGlow
                  className="group h-full"
                  backgroundColor="#0C0C0E"
                  borderRadius={16}
                  glowRadius={32}
                  edgeSensitivity={20}
                  glowColor="142 70 65"
                  colors={['#4ADE80', '#c084fc', '#38bdf8']}
                >
                  <div className="flex flex-col items-center gap-3 p-3 text-center sm:gap-4 sm:p-5">
                    <div className="aspect-square w-full overflow-hidden rounded-[20px] sm:rounded-[28px]">
                      <MemberAvatar
                        src={member.avatar}
                        alt={`${member.name} avatar`}
                        size={160}
                        className="size-full object-cover grayscale transition duration-300 group-hover:grayscale-0"
                      />
                    </div>
                    <h3
                      className="m-0 w-full truncate text-sm font-bold sm:text-base text-zinc-200"
                      title={member.name}
                    >
                      {member.name}
                    </h3>
                  </div>
                </BorderGlow>
              </AnimateInView>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
