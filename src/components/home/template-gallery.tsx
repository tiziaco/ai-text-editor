"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation } from "convex/react";

import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "@/components/ui/carousel";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { templates } from "@/constants/templates";
import { api } from "../../../convex/_generated/api";


export default function TemplateGallery() {
	const router = useRouter();
	const create = useMutation(api.documents.create);
	const [isCreating, setIsCreating] = useState(false);

	const onTemplateClick = async (title: string, initialContent: string) => {
		setIsCreating(true);
		try {
			const documentId = await create({ title, initialContent });
			router.push(`/documents/${documentId}`);
		} catch (error) {
			toast.error("Failed to create document");
			console.error("Failed to create document:", error);
		} finally {
			setIsCreating(false);
		}
	};

	return (
		<div className="bg-[#F1F3F4]">
			<div className="max-w-7xl mx-auto px-16 py-6 flex flex-col gap-y-4">
				<h3 className="font-medium">Start a new document</h3>
				<Carousel>
					<CarouselContent className="—ml-4">
						{templates.map((template) => (
							<CarouselItem
								key={template.id}
								className="basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6 2xl:basis-[14.285714%] pl-4"
							>
								<div
									className={cn(
										"aspect-3/4 flex flex-col gap-y-2.5",
										isCreating && "pointer-events-none opacity-50" 
									)}
								>
									<button
										disabled={isCreating}
										onClick={() => onTemplateClick(template.label, template.initialContent)}
										style={{
											backgroundImage: `url(${template.imageUrl})`,
											backgroundSize: "cover",
											backgroundPosition: "center",
											backgroundRepeat: "no-repeat",
										}}
										className="size-full hover:border-blue-500 rounded-sm border transition flex flex-col items-center justify-center gap-y-4 hover:bg-blue-50 bg-white"
									/>
									<p className="text-sm font-medium truncate">
										{template.label}
									</p>
								</div>
							</CarouselItem>
						))}
					</CarouselContent>
					<CarouselPrevious className="-translate-y-1/2 bg-white rounded-full shadow-md hover:bg-gray-100 [&_svg]:size-5" />
					<CarouselNext className="-translate-y-1/2 bg-white rounded-full shadow-md hover:bg-gray-100 [&_svg]:size-5" />
				</Carousel>
			</div>
		</div>
	)
}
