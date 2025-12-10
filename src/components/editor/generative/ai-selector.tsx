"use client";

import { Command, CommandInput } from "@/components/ui/command";

import { useCompletion } from '@ai-sdk/react'
import { ArrowUp, Loader2 } from "lucide-react";
import { useRequiredEditor } from "@/hooks/use-required-editor";
import { addAIHighlight } from "@/components/editor/extensions/ai-highlight";
import { useState, useMemo } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import AICompletionCommands from "./ai-completion-command";
import AISelectorCommands from "./ai-selector-commands";
import { getSelectionText } from "../utils/text-selection";
import { markdownToHTML } from "../utils/markdown-to-html";
//TODO: I think it makes more sense to create a custom Tiptap extension for this functionality https://tiptap.dev/docs/editor/ai/introduction

interface AISelectorProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AISelector({ onOpenChange }: AISelectorProps) {
  const editor = useRequiredEditor();
  const [inputValue, setInputValue] = useState("");

  const { completion, complete, isLoading } = useCompletion({
    api: "/api/generate",
    onError: (error) => {
      // Detect rate limit (429) errors from the API.
      // TODO: improve error handling in the future
      const status = (error as any)?.status || (error as any)?.response?.status;
      const isRateLimited = status === 429;

      if (isRateLimited) {
        toast.error("You have reached your request limit for the day.");
      } else {
        toast.error(error.message || "An error occurred while generating content.");
      }
    },
    // onFinish: (prompt, completion) => {
    //   console.log('AI Completion finished:', { prompt, completion });
    // },
  });

  const hasCompletion = completion.length > 0;

  // Convert markdown completion to HTML for Tiptap
  const completionHTML = useMemo(() => {
    if (!completion) return "";
    const html = markdownToHTML(completion);
    return html;
  }, [completion]);

  return (
    <Command className="w-[350px]">
      {hasCompletion && (
        <div className="flex max-h-[400px]">
          <ScrollArea>
            <div 
              className="prose p-2 px-4 prose-sm"
              dangerouslySetInnerHTML={{ __html: completionHTML }}
            />
          </ScrollArea>
        </div>
      )}

      {isLoading && (
        <div className="flex h-12 w-full items-center px-4 text-sm font-medium text-purple-500">
          <Sparkles className="mr-2 h-4 w-4 shrink-0" />
          AI is thinking
          <div className="ml-2 mt-1">
            <Loader2 className="h-4 w-4 animate-spin" />
          </div>
        </div>
      )}
      {!isLoading && (
        <>
          <div className="relative">
            <CommandInput
              value={inputValue}
              onValueChange={setInputValue}
              autoFocus
              placeholder={hasCompletion ? "Tell AI what to do next" : "Ask AI to edit or generate..."}
              onFocus={() => addAIHighlight(editor)}
            />
            <Button
              size="icon"
              className="absolute right-2 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-purple-500 hover:bg-purple-900"
              onClick={() => {
                if (completion)
                  return complete(completion, {
                    body: { option: "zap", command: inputValue },
                  }).then(() => setInputValue(""));

                const text = getSelectionText(editor);

                complete(text, {
                  body: { option: "zap", command: inputValue },
                }).then(() => setInputValue(""));
              }}
            >
              <ArrowUp className="h-4 w-4" />
            </Button>
          </div>
          {hasCompletion ? (
            <AICompletionCommands
              onDiscard={() => {
                editor.chain().unsetHighlight().focus().run();
                onOpenChange(false);
              }}
              completion={completionHTML}
            />
          ) : (
            <AISelectorCommands onSelect={(value, option) => {
              complete('', { body: { prompt: value, option } });
            }} />
          )}
        </>
      )}
    </Command>
  );
}
