"use client";

import { useState, useRef } from "react";

import { ArrowUp, Loader2, Sparkles } from "lucide-react";
import { useRequiredEditor } from "@/hooks/use-required-editor";
import { Command, CommandInput } from "@/components/ui/command";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

import AiEditMenu from "./ai-edit-menu";
import { getSelectionText } from "../utils/text-selection";
import { addAIHighlight } from "../extensions/ai-highlight";
import { 
  insertStreamingCompletion, 
  type AICompletionState 
} from "../utils/ai-completion-handler";

interface AiPanelProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AiPanel({ onOpenChange }: AiPanelProps) {
  const editor = useRequiredEditor();
  const [inputValue, setInputValue] = useState("");
  const [completionState, setCompletionState] = useState<AICompletionState | null>(null);
  const completionStateRef = useRef<AICompletionState | null>(null);
  const [isStreaming, setIsStreaming] = useState(false);

  const generateText = async (prompt: string, option: string, command?: string) => {
    setIsStreaming(true);
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt, option, command }),
      });

      if (!response.ok) {
        if (response.status === 429) {
          toast.error("You have reached your request limit for the day.");
          setIsStreaming(false);
          return;
        }
        throw new Error("Failed to generate text");
      }

      if (!response.body) {
        throw new Error("No response body");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let accumulated = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        accumulated += chunk;
        
        if (completionStateRef.current) {
             const updatedState = insertStreamingCompletion(
                editor, 
                accumulated, 
                completionStateRef.current
             );
             completionStateRef.current = updatedState;
        }
      }
      
      // Flush any remaining bytes
      const remaining = decoder.decode();
      if (remaining) {
        accumulated += remaining;
        if (completionStateRef.current) {
          const updatedState = insertStreamingCompletion(
             editor, 
             accumulated, 
             completionStateRef.current
          );
          completionStateRef.current = updatedState;
        }
      }
      
      // Final update to ensure UI is in sync
      if (completionStateRef.current) {
        setCompletionState(completionStateRef.current);
      }

    } catch (error) {
      console.error(error);
      toast.error("An error occurred while generating content.");
    } finally {
      setIsStreaming(false);
      onOpenChange(false);
    }
  };

  const handleAccept = () => {
    setCompletionState(null);
    setIsStreaming(false);
    onOpenChange(false);
  };

  const handleDiscard = () => {
    setCompletionState(null);
    setIsStreaming(false);
    onOpenChange(false);
  };

  const handleSelectAction = (text: string, option: string, mode: "insert" | "replace") => {
    const { from, to } = editor.state.selection;
    const originalText = editor.state.doc.textBetween(from, to);
    
    // Initialize completion state
    const state: AICompletionState = {
      originalFrom: from,
      originalTo: to,
      mode,
      completionStartPos: mode === "replace" ? from : to,
      completionEndPos: mode === "replace" ? from : to,
      originalText,
    };
    
    // Set both state and ref
    completionStateRef.current = state;
    setCompletionState(state);
    
    // Start the completion
    generateText(text, option);
  };

  const hasCompletion = completionState !== null;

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
        {!isStreaming && !completionState && (
          <>
            <div className="relative">
              <CommandInput
                value={inputValue}
                onValueChange={setInputValue}
                autoFocus
                placeholder="Ask AI to edit or generate..."
                onFocus={() => addAIHighlight(editor)}
              />
              {inputValue && (
                <Button
                  size="icon"
                  className="absolute right-2 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-purple-500 hover:bg-purple-900"
                  onClick={() => {
                    const text = getSelectionText(editor);
                    const { from, to } = editor.state.selection;
                    const originalText = editor.state.doc.textBetween(from, to);
                    
                    const state: AICompletionState = {
                      originalFrom: from,
                      originalTo: to,
                      mode: "replace",
                      completionStartPos: from,
                      completionEndPos: from,
                      originalText,
                    };
                    
                    // Set both state and ref
                    completionStateRef.current = state;
                    setCompletionState(state);
                    
                    generateText(text, "zap", inputValue).then(() => setInputValue(""));
                  }}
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
