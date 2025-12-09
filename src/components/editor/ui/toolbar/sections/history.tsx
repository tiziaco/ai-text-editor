"use client";

import { Undo2Icon, Redo2Icon, PrinterIcon, SpellCheckIcon } from 'lucide-react';
import { ToolbarButton } from '../toolbar-button';
import { undo, redo, print, toggleSpellCheck } from '@/components/editor/commands';

export function HistorySection() {
	return (
		<>
			<ToolbarButton
				tooltip="Undo"
				icon={Undo2Icon}
				onClick={undo}
			/>
			<ToolbarButton
				tooltip="Redo"
				icon={Redo2Icon}
				onClick={redo}
			/>
			<ToolbarButton
				tooltip="Print"
				icon={PrinterIcon}
				onClick={print}
			/>
			<ToolbarButton
				tooltip="Spell Check"
				icon={SpellCheckIcon}
				onClick={toggleSpellCheck}
			/>
		</>
	);
}
