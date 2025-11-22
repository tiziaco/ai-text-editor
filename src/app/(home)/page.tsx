"use client";

import Navbar from "@/components/home/navbar";
import TemplateGallery from "@/components/home/template-gallery";
import { usePaginatedQuery, useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import DocumentsTable from "@/components/home/documents-table";
import { useSearchParam } from "@/hooks/use-search-parm";

export default function Home() {
	const [search] = useSearchParam("search");
	const { results, status, loadMore} = usePaginatedQuery(api.documents.get, {search}, {initialNumItems: 5});

	if (results === undefined) {
		return <div>Loading...</div>;
	}
	
	return (
		<div className="min-h-screen flex-col flex">
			<div className="fixed top-0 left-0 right-0 z-10 h-16 p-4 bg-white">
				<Navbar />
			</div>
			<main className="mt-16">
				<TemplateGallery />
				<DocumentsTable
					documents={results}
					loadMore={loadMore}
					status={status}
				/>
			</main>
		</div>
	);
}
