import { ArrowDownWideNarrow, CheckCheck, RefreshCcwDot, StepForward, WrapText } from "lucide-react";
import { getPrevText, getSelectionText } from "../utils/text-selection";
import { useRequiredEditor } from "@/hooks/use-required-editor";
import { CommandGroup, CommandItem, CommandSeparator } from "@/components/ui/command";

const options = [
  {
    value: "improve",
    label: "Improve writing",
    icon: RefreshCcwDot,
    mode: "replace" as const,
  },
  {
    value: "fix",
    label: "Fix grammar",
    icon: CheckCheck,
    mode: "replace" as const,
  },
  {
    value: "shorter",
    label: "Make shorter",
    icon: ArrowDownWideNarrow,
    mode: "replace" as const,
  },
  {
    value: "longer",
    label: "Make longer",
    icon: WrapText,
    mode: "replace" as const,
  },
];

interface AISelectorCommandsProps {
  onSelect: (value: string, option: string, mode: "insert" | "replace") => void;
}

const AiEditMenu = ({ onSelect }: AISelectorCommandsProps) => {
  const editor = useRequiredEditor();

  return (
    <>
      <CommandGroup heading="Edit or review selection">
        {options.map((option) => (
          <CommandItem
            onSelect={(value) => {
              const text = getSelectionText(editor);
              onSelect(text, value, option.mode);
            }}
            className="flex gap-2 px-4"
            key={option.value}
            value={option.value}
          >
            <option.icon className="h-4 w-4 text-purple-500" />
            {option.label}
          </CommandItem>
        ))}
      </CommandGroup>
      <CommandSeparator />
      <CommandGroup heading="Use AI to do more">
        <CommandItem
          onSelect={() => {
            // Use selection.to (end of selection) to get all text up to that point
            const pos = editor.state.selection.to;
            const text = getPrevText(editor, pos);
            onSelect(text, "continue", "insert");
          }}
          value="continue"
          className="gap-2 px-4"
        >
          <StepForward className="h-4 w-4 text-purple-500" />
          Continue writing
        </CommandItem>
      </CommandGroup>
    </>
  );
};

export default AiEditMenu;
