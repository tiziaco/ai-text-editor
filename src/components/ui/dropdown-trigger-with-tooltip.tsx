"use client"

import React from 'react'
import { Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip'
import { DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

interface Props {
  tooltip: string
  side?: 'top' | 'bottom' | 'left' | 'right'
  sideOffset?: number
  ariaLabel?: string
  children: React.ReactNode
}

export function DropdownTriggerWithTooltip({ tooltip, side = 'bottom', sideOffset = 2, ariaLabel, children }: Props) {
  const child = React.isValidElement(children)
    ? React.cloneElement(children as React.ReactElement, { 'aria-label': ariaLabel ?? tooltip } as any)
    : children

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <DropdownMenuTrigger asChild>
          {child}
        </DropdownMenuTrigger>
      </TooltipTrigger>
      <TooltipContent sideOffset={sideOffset} side={side}>{tooltip}</TooltipContent>
    </Tooltip>
  )
}
