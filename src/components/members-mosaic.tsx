import DriftWall from '@/components/ui/drift-wall'
import { filterOnlyGigachadMembers } from '@/server/discord/filters'
import { getServerMembers } from '@/server/discord/get-server-members'
import { getMemberAvatarUrl } from '@/server/discord/helpers'
import type { DiscordMember } from '@/server/discord/types'

const MAX_LIMIT = 200

const getMemberName = (member: DiscordMember) =>
  member.nick || member.user.global_name || member.user.username

const toTileImage = (url: string) =>
  url.startsWith('http') ? `${url}?size=256` : url

export const MembersMosaic = async () => {
  const members = await getServerMembers({ limit: MAX_LIMIT }).then(
    filterOnlyGigachadMembers,
  )

  const items = members.map((member) => ({
    image: toTileImage(getMemberAvatarUrl(member)),
    title: getMemberName(member),
  }))

  return (
    // Full-bleed on mobile; on desktop it bleeds out to the right edge of the viewport.
    <div className="relative -mx-6 h-[560px] w-[calc(100%+3rem)] sm:h-[640px] lg:mx-0 lg:h-[min(88svh,820px)] lg:w-[calc(100%+max(1.5rem,(100vw-1200px)/2+1.5rem))] [mask-image:linear-gradient(180deg,transparent,#000_12%,#000_88%,transparent)] lg:[mask-composite:intersect] lg:[mask-image:linear-gradient(180deg,transparent,#000_12%,#000_88%,transparent),linear-gradient(90deg,transparent,#000_18%)]">
      <DriftWall
        items={items}
        columns={7}
        tileWidth={140}
        tileHeight={140}
        gap={16}
        radius={28}
        speed={32}
        pauseOnHover
        overlayColor="#000000"
        fallbackImage="/discord-avatar.webp"
        fade={0.4}
      />
    </div>
  )
}
