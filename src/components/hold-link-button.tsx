'use client'

import type { ComponentProps } from 'react'
import HoldButton from '@/components/ui/hold-button'
import { openExternal } from '@/lib/open-external'

const PRESETS = {
  discord: {
    backgroundColor: '#0A0A0A',
    fillColor: '#5865F2',
    textColor: '#FAFAFA',
    fillTextColor: '#FFFFFF',
  },
  youtube: {
    backgroundColor: '#0A0A0A',
    fillColor: '#DC2626',
    textColor: '#FAFAFA',
    fillTextColor: '#FFFFFF',
  },
} as const

type HoldButtonProps = ComponentProps<typeof HoldButton>

interface Props
  extends Omit<HoldButtonProps, 'onHold' | keyof (typeof PRESETS)['discord']> {
  url: string
  variant?: keyof typeof PRESETS
}

/** Hold-to-confirm button that opens an external link (Discord, YouTube…). */
export const HoldLinkButton = ({
  url,
  variant = 'discord',
  holdTime = 900,
  radius = 12,
  ...props
}: Props) => {
  return (
    <HoldButton
      {...PRESETS[variant]}
      holdTime={holdTime}
      radius={radius}
      resetAfter={1500}
      onHold={() => openExternal(url)}
      className="font-bold"
      {...props}
    />
  )
}
