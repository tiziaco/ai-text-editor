import Editor from "@/components/editor/editor"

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
      Document Id: {documentId}
      <Editor />
    </div>
  );
}
