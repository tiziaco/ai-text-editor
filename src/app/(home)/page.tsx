"use client";

import Navbar from "@/components/home/navbar";
import TemplateGallery from "@/components/home/template-gallery";
import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";

export default function Home() {
	const documents = useQuery(api.documents.get);

	if (documents === undefined) {
		return <div>Loading...</div>;
	}
	
	return (
		<div className="min-h-screen flex-col flex">
			<div className="fixed top-0 left-0 right-0 z-10 h-16 p-4 bg-white">
				<Navbar />
			</div>
			<main className="mt-16">
				<TemplateGallery />
				{documents && documents.map((doc) => (
					<div key={doc._id.toString()}>{doc.title}</div>
				))}
			</main>
		</div>
	);
}
