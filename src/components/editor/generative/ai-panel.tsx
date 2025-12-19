"use client";

import { useState } from "react";

import { ArrowUp, Loader2, Sparkles } from "lucide-react";
import { useRequiredEditor } from "@/hooks/use-required-editor";
import { useAiGenerationStore } from "@/hooks/use-ai-generation-store";
import { Command, CommandInput } from "@/components/ui/command";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

import AiEditMenu from "./ai-edit-menu";
import { getSelectionText } from "../utils/text-selection";
import { addAIHighlight } from "../extensions/ai-highlight";
import type { AiGenerationMode } from "../extensions/ai-generation";

interface AiPanelProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AiPanel({ onOpenChange }: AiPanelProps) {
  const editor = useRequiredEditor();
  const [inputValue, setInputValue] = useState("");
  
  // Use the new hook for reactive state
  const { isStreaming, hasCompletion, error } = useAiGenerationStore(editor);

  const handleSelectAction = (
    text: string,
    option: string,
    mode: AiGenerationMode
  ) => {
    // Use the new extension command
    editor.commands.aiGenerate({
      prompt: text,
      option: option as any,
      mode,
      onComplete: () => {
        onOpenChange(false);
      },
      onError: (error) => {
        console.error(error);
        toast.error(error.message || "An error occurred while generating content.");
      },
    });
  };

  const handleCustomPrompt = () => {
    if (!inputValue) return;

    const text = getSelectionText(editor);
    const { from, to } = editor.state.selection;

    editor.commands.aiGenerate({
      prompt: text,
      option: "zap",
      command: inputValue,
      mode: "replace",
      onComplete: () => {
        setInputValue("");
        onOpenChange(false);
      },
      onError: (error) => {
        console.error(error);
        toast.error(error.message || "An error occurred while generating content.");
      },
    });
  };

  return (
    <div className="relative">
      <Command className="w-[350px]">
        {isStreaming && (
          <div className="flex h-12 w-full items-center px-4 text-sm font-medium text-purple-500">
            <Sparkles className="mr-2 h-4 w-4 shrink-0" />
            AI is generating
            <div className="ml-2 mt-1">
              <Loader2 className="h-4 w-4 animate-spin" />
            </div>
          </div>
        )}
        {error && (
          <div className="flex h-12 w-full items-center px-4 text-sm font-medium text-red-500">
            Error: {error.message}
          </div>
        )}
        {!isStreaming && !hasCompletion && (
          <>
            <div className="relative">
              <CommandInput
                value={inputValue}
                onValueChange={setInputValue}
                autoFocus
                placeholder="Ask AI to edit or generate..."
                onFocus={() => addAIHighlight(editor)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && inputValue) {
                    e.preventDefault();
                    handleCustomPrompt();
                  }
                  if (e.key === "Escape") {
                    onOpenChange(false);
                  }
                }}
              />
              {inputValue && (
                <Button
                  size="icon"
                  className="absolute right-2 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-purple-500 hover:bg-purple-900"
                  onClick={handleCustomPrompt}
                >
                  <ArrowUp className="h-4 w-4" />
                </Button>
              )}
            </div>
            <AiEditMenu onSelect={handleSelectAction} />
          </>
        )}
      </Command>
    </div>
  );
}
