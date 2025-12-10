import { Fragment, type ReactNode, useEffect } from "react";
import { EditorBubble } from "../ui/bubble-menu/editor-bubble";
import { removeAIHighlight } from "../extensions/ai-highlight";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import { AISelector } from "./ai-selector";
import { useRequiredEditor } from "@/hooks/use-required-editor";

interface GenerativeMenuSwitchProps {
  children: ReactNode;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}
const GenerativeMenuSwitch = ({ children, open, onOpenChange }: GenerativeMenuSwitchProps) => {
  const editor = useRequiredEditor();

  useEffect(() => {
    if (!open) removeAIHighlight(editor);
  }, [open]);
  return (
    <EditorBubble
      options={{
        placement: open ? "bottom-start" : "top",
        onHide: () => {
          onOpenChange(false);
          editor.chain().unsetHighlight().run();
        },
      }}
      className="flex w-fit max-w-[90vw] overflow-hidden rounded-md border border-muted bg-background shadow-xl"
    >
      {open && <AISelector open={open} onOpenChange={onOpenChange} />}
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

export default GenerativeMenuSwitch;
