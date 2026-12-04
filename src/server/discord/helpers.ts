import { DISCORD_BASE_IMAGE_URL } from '@/consts'
import type { DiscordMember } from './types'

const getMemberAvatarUrl = (member: DiscordMember, size?: number) => {
  if (!member.user.avatar) return '/discord-avatar.webp'
  const url = `${DISCORD_BASE_IMAGE_URL}/avatars/${member.user.id}/${member.user.avatar}.png`
  return size ? `${url}?size=${size}` : url
}

const getMemberName = (member: DiscordMember) =>
  member.nick || member.user.global_name || member.user.username

export { getMemberAvatarUrl, getMemberName }
