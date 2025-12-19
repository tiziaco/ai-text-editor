import { BubbleMenu } from "@tiptap/react/menus";
import { useRequiredEditor } from "@/hooks/use-required-editor";
import { Button } from "@/components/ui/button";
import { Check, X } from "lucide-react";

export const AIReviewMenu = () => {
  const editor = useRequiredEditor();

  const shouldShow = ({ editor }: { editor: any }) => {
    // Show when there's an active AI completion
    return editor.isActive("ai-completion");
  };

  const onAccept = () => {
    // Use the new extension command
    editor.commands.aiAccept();
  };

  const onDiscard = () => {
    // Use the new extension command
    editor.commands.aiReject();
  };

  return (
    <BubbleMenu
      editor={editor}
      pluginKey="ai-review-menu"
      shouldShow={shouldShow}
      options={{
        placement: "bottom",
      }}
      className="flex items-center gap-2 rounded-md border bg-background p-1.5 shadow-lg z-9999"
    >
      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="sm"
          onClick={onAccept}
          className="h-8 px-3 text-green-600 hover:text-green-700 hover:bg-green-50"
          title="Accept (⌘+Enter)"
        >
          <Check className="h-4 w-4 mr-1" />
          Accept
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={onDiscard}
          className="h-8 px-3 text-red-600 hover:text-red-700 hover:bg-red-50"
          title="Reject (Esc)"
        >
          <X className="h-4 w-4 mr-1" />
          Reject
        </Button>
      </div>
      <div className="text-xs text-muted-foreground border-l pl-2">
        ⌘+Enter to accept · Esc to reject
      </div>
    </BubbleMenu>
  );
};
