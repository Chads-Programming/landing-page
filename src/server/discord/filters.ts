import {
  CONSPIRADOR_ROLE,
  FEMBOY_ROL,
  GIGA_CHAD_ROLE,
  HALL_OF_FAME_CHANNEL_ROLE_ID,
  KUKARDO_ROL,
  MAQUINTERO_ROL,
  ULTRA_CHAD_ROLE,
} from '@/consts'
import type { DiscordMember } from './types'

const filterOnlyValueMembers = (members: DiscordMember[]) =>
  members.filter((member: DiscordMember) => {
    return (
      member.roles.includes(GIGA_CHAD_ROLE) ||
      member.roles.includes(CONSPIRADOR_ROLE) ||
      member.roles.includes(FEMBOY_ROL) ||
      member.roles.includes(MAQUINTERO_ROL) ||
      member.roles.includes(KUKARDO_ROL)
    )
  })

const filterUltraChadMembers = (members: DiscordMember[]) => {
  return members.filter((member: DiscordMember) => {
    return member.roles.includes(ULTRA_CHAD_ROLE)
  })
}

const filterHallOfFameMembers = (members: DiscordMember[]) => {
  return members.filter((member: DiscordMember) => {
    return member.roles.includes(HALL_OF_FAME_CHANNEL_ROLE_ID)
  })
}

export {
  filterHallOfFameMembers,
  filterOnlyValueMembers as filterOnlyGigachadMembers,
  filterUltraChadMembers,
}
