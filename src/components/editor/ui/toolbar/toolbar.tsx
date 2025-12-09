"use client";

import { Separator } from '@/components/ui/separator';
import { HistorySection } from './sections/history';
import { TextFormattingSection } from './sections/text-formatting';
import { TextStyleSection } from './sections/text-style';
import { TextColorSection } from './sections/text-color';
import { AlignmentSection } from './sections/alignment';
import { ListsSection } from './sections/lists';
import { HeadingsSection } from './sections/headings';
import { InsertSection } from './sections/insert';

export default function Toolbar() {
	return (
		<div className="bg-muted px-2.5 py-1.5 rounded-full min-h-[10] flex items-center gap-x-0.5 overflow-x-auto">
			<HistorySection />
			<Separator orientation="vertical" className="mx-1 bg-neutral-300 data-[orientation=vertical]:h-5" />

			<TextFormattingSection />
			<Separator orientation="vertical" className="mx-1 bg-neutral-300 data-[orientation=vertical]:h-5" />

			<HeadingsSection />
			<Separator orientation="vertical" className="mx-1 bg-neutral-300 data-[orientation=vertical]:h-5" />

			<TextStyleSection />
			<Separator orientation="vertical" className="mx-1 bg-neutral-300 data-[orientation=vertical]:h-5" />

			<TextColorSection />
			<Separator orientation="vertical" className="mx-1 bg-neutral-300 data-[orientation=vertical]:h-5" />

			<InsertSection />
			<Separator orientation="vertical" className="mx-1 bg-neutral-300 data-[orientation=vertical]:h-5" />

			<AlignmentSection />
			<ListsSection />
		</div>
	);
}
