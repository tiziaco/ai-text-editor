import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import SearchInput from "./search-input";
import { UserButton } from "@clerk/clerk-react";

export default function Navbar() {
	return (
		<nav className="w-full h-full flex items-center justify-between">
			<div className="flex gap-3 items-center shrink-0 pr-6">
				<Link href="/" className="">
					<Image
						src="/logos/logo.svg"
						alt="AI Text Editor Logo"
						width={32}
						height={32}
					/>
				</Link>
				<h3 className="text-xl font-semibold">AI Text Editor</h3>
			</div>
			<Suspense fallback={<div className="flex-1" />}>
				<SearchInput />
			</Suspense>
			<UserButton />
			<div/>
		</nav>
	);
}
