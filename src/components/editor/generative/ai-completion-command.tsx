import { CommandGroup, CommandItem, CommandSeparator } from "@/components/ui/command";
import { useRequiredEditor } from "@/hooks/use-required-editor";
import { Check, TextQuote, TrashIcon } from "lucide-react";
import { removeAIHighlight } from "../extensions/ai-highlight";

const AICompletionCommands = ({
  completion,
  onDiscard,
}: {
  completion: string;
  onDiscard: () => void;
}) => {
  const editor = useRequiredEditor();

  return (
    <>
      <CommandGroup>
        <CommandItem
          className="gap-2 px-4"
          value="replace"
          onSelect={() => {
            const selection = editor.view.state.selection;

            // Remove existing highlight before inserting
            removeAIHighlight(editor);

            editor
              .chain()
              .focus()
              .insertContentAt(
                {
                  from: selection.from,
                  to: selection.to,
                },
                completion,
              )
              .run();
          }}
        >
          <Check className="h-4 w-4 text-muted-foreground" />
          Replace selection
        </CommandItem>
        <CommandItem
          className="gap-2 px-4"
          value="insert"
          onSelect={() => {
            const selection = editor.view.state.selection;

            // Remove existing highlight before inserting
            removeAIHighlight(editor);

            editor
              .chain()
              .focus()
              .insertContentAt(selection.to, completion) //Use selection.to + 1 to insert in new line
              .run();
          }}
        >
          <TextQuote className="h-4 w-4 text-muted-foreground" />
          Insert at cursor
        </CommandItem>
      </CommandGroup>
      <CommandSeparator />

      <CommandGroup>
        <CommandItem onSelect={onDiscard} value="thrash" className="gap-2 px-4">
          <TrashIcon className="h-4 w-4 text-muted-foreground" />
          Discard
        </CommandItem>
      </CommandGroup>
    </>
  );
};

export default AICompletionCommands;
