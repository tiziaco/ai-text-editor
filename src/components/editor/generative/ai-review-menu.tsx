import { BubbleMenu } from "@tiptap/react/menus";
import { useRequiredEditor } from "@/hooks/use-required-editor";
import { Button } from "@/components/ui/button";
import { Check, X } from "lucide-react";
import { discardAIHighlight } from "../utils/ai-completion-handler";

export const AIReviewMenu = () => {
  const editor = useRequiredEditor();

  const shouldShow = ({ editor }: { editor: any }) => {
    return editor.isActive("ai-highlight");
  };

  const onAccept = () => {
    editor.chain().focus().unsetAIHighlight().run();
  };

  const onDiscard = () => {
    discardAIHighlight(editor);
  };

  return (
    <BubbleMenu
      editor={editor}
      pluginKey="ai-review-menu"
      shouldShow={shouldShow}
      options={{
        placement: "bottom",
      }}
      className="flex items-center gap-1 rounded-md border bg-background p-1 shadow-md z-9999"
    >
      <Button
        variant="ghost"
        size="sm"
        onClick={onAccept}
        className="h-8 w-8 p-0 text-green-600 hover:text-green-700 hover:bg-green-50"
      >
        <Check className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={onDiscard}
        className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
      >
        <X className="h-4 w-4" />
      </Button>
    </BubbleMenu>
  );
};
