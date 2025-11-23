import Editor from "@/components/editor/editor"
import Navbar from "@/components/editor/navbar";
import { Room } from "@/components/editor/room";
import Toolbar from "@/components/editor/toolbar";

interface DocumentIdPageProps {
	params: Promise<{
		documentId: string;
	}>;
	// optional:
	// searchParams?: { [key: string]: string | string[] | undefined };
}

export default async function DocumentIdPage({ params }: DocumentIdPageProps) {
	const { documentId } = await params;

	return (
		<Room>
			<div className="min-h-screen bg-[#fafbfd]">
				<div className="flex flex-col px-4 pt-2 gap-y-2 fixed top-0 left-0 right-0 z-10 bg-[#fafbfd] print:hidden">
					<Navbar />
					<Toolbar />
				</div>
				<div className="pt-[114px] print:pt-0">
						<Editor />
				</div>
			</div>
		</Room>
	);
}
