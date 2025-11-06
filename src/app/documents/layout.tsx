interface DocumentsLayoutProps {
  children: React.ReactNode;
}

export default function DocumentsLayout({ children }: DocumentsLayoutProps) {
  return (
		<div className="flex flex-col gap-y-4">
			<nav className="w-full bg-blue-800"> Documents navbar</nav>
			{children}
		</div>
  )
}
