'use client'

import type { ComponentProps } from 'react'
import SpecularButton from '@/components/ui/specular-button'
import { openExternal } from '@/lib/open-external'

interface Props extends Omit<ComponentProps<typeof SpecularButton>, 'onClick'> {
  url: string
}

/** Dark specular button that opens an external link. */
export const SpecularLinkButton = ({ url, ...props }: Props) => {
  return (
    <SpecularButton
      size="md"
      radius={12}
      tint="#0A0A0A"
      tintOpacity={1}
      baseColor="#3F3F46"
      lineColor="#BBF7D0"
      textColor="#FAFAFA"
      onClick={() => openExternal(url)}
      {...props}
    />
  )
}
