import Editor from "@/components/editor/editor"
import Navbar from "@/components/editor/navbar";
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
    <div>
      <Navbar />
      <Toolbar />
      <Editor />
    </div>
  );
}
