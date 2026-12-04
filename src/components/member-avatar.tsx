'use client'

import Image from 'next/image'
import { useState } from 'react'

const FALLBACK_AVATAR = '/discord-avatar.webp'

interface Props {
  src: string
  alt: string
  size: number
  className?: string
}

/** Discord avatar that falls back to the default avatar when the CDN 404s. */
export const MemberAvatar = ({ src, alt, size, className }: Props) => {
  const [failed, setFailed] = useState(false)

  return (
    <Image
      src={failed ? FALLBACK_AVATAR : src}
      alt={alt}
      width={size}
      height={size}
      draggable={false}
      className={className}
      onError={() => setFailed(true)}
    />
  )
}
