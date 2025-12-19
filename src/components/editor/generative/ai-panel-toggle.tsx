import { Fragment, type ReactNode, useEffect } from "react";
import { EditorBubble } from "../ui/bubble-menu/editor-bubble";
import { removeAIHighlight } from "../extensions/ai-highlight";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import { AiPanel } from "./ai-panel";
import { useRequiredEditor } from "@/hooks/use-required-editor";

interface GenerativeMenuSwitchProps {
  children: ReactNode;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}
const AiPanelToggle = ({ children, open, onOpenChange }: GenerativeMenuSwitchProps) => {
  const editor = useRequiredEditor();

  // Don't automatically remove highlights when panel closes
  // The highlights should persist for review and should only be removed
  // when the user explicitly accepts or discards them
  // Original code: useEffect(() => { if (!open) removeAIHighlight(editor); }, [open]);
	
  return (
    <EditorBubble
      pluginKey="ai-bubble-menu"
      options={{
        placement: open ? "bottom-start" : "top",
        onHide: () => {
          onOpenChange(false);
          editor.chain().unsetHighlight().run();
        },
      }}
      className="flex w-fit max-w-[90vw] overflow-hidden rounded-md border border-muted bg-background shadow-xl"
    >
      {open && <AiPanel open={open} onOpenChange={onOpenChange} />}
      {!open && (
        <Fragment>
          <Button
            className="gap-1 rounded-none text-purple-500"
            variant="ghost"
            onClick={() => onOpenChange(true)}
            size="sm"
          >
            <Sparkles className="h-5 w-5" />
            Ask AI
          </Button>
          {children}
        </Fragment>
      )}
    </EditorBubble>
  );
};

export default AiPanelToggle;
