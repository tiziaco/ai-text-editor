"use client";

import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';
import { Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';

interface ToolbarButtonProps {
  onClick?: () => void;
  isActive?: boolean;
  icon: LucideIcon;
  tooltip?: string;
}

export function ToolbarButton({ onClick, isActive, icon: Icon, tooltip }: ToolbarButtonProps) {
	const button = (
		<button
			type="button"
			onClick={onClick}
			aria-label={tooltip}
			className={cn(
				"text-sm h-7 min-w-7 flex items-center justify-center rounded-sm hover:bg-neutral-200/80",
				isActive && "bg-neutral-200/80"
			)}
		>
			<Icon className="size-4" />
		</button>
	);

	return (
		<Tooltip>
			<TooltipTrigger asChild>{button}</TooltipTrigger>
			<TooltipContent sideOffset={2} side="bottom">{tooltip}</TooltipContent>
		</Tooltip>
	);
}
