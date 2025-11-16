import Navbar from "@/components/home/navbar";

export default function Home() {
	return (
		<div className="min-h-screen flex-col flex">
			<div className="fixed top-0 left-0 right-0 z-10 h-16 p-4 bg-white">
				<Navbar />
			</div>
			<main className="mt-16">
				<p className="text-2xl text-zinc-600 dark:text-zinc-400">Welcome to the AI Text Editor</p>
			</main>
		</div>
	);
}
