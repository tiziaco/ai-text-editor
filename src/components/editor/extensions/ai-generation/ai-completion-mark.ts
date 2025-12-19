import { Mark, mergeAttributes } from "@tiptap/core";

export interface AiCompletionOptions {
  HTMLAttributes: Record<string, string>;
}

declare module "@tiptap/core" {
  interface Commands<ReturnType> {
    aiCompletion: {
      /**
       * Set an AI completion mark
       */
      setAiCompletion: (attributes?: {
        completionId: string;
        originalText?: string;
        color?: string;
      }) => ReturnType;
      /**
       * Unset AI completion mark
       */
      unsetAiCompletion: () => ReturnType;
    };
  }
}

/**
 * AI Completion Mark
 * 
 * This mark is used to highlight AI-generated content that is being previewed.
 * It's separate from AiHighlight which is used for the original selected context.
 * 
 * Visual distinction:
 * - AiHighlight (blue): Shows the original text being edited
 * - AiCompletion (green): Shows the AI-generated suggestion
 */
export const AiCompletion = Mark.create<AiCompletionOptions>({
  name: "ai-completion",

  addOptions() {
    return {
      HTMLAttributes: {},
    };
  },

  addAttributes() {
    return {
      completionId: {
        default: null,
        parseHTML: (element) => element.getAttribute("data-completion-id"),
        renderHTML: (attributes) => {
          if (!attributes.completionId) {
            return {};
          }
          return {
            "data-completion-id": attributes.completionId,
          };
        },
      },
      originalText: {
        default: null,
        parseHTML: (element) => element.getAttribute("data-original-text"),
        renderHTML: (attributes) => {
          if (!attributes.originalText) {
            return {};
          }
          return {
            "data-original-text": attributes.originalText,
          };
        },
      },
      color: {
        default: null,
        parseHTML: (element) =>
          element.getAttribute("data-color") || element.style.backgroundColor,
        renderHTML: (attributes) => {
          if (!attributes.color) {
            return {};
          }
          return {
            "data-color": attributes.color,
            style: `background-color: ${attributes.color}; color: inherit`,
          };
        },
      },
    };
  },

  parseHTML() {
    return [
      {
        tag: "mark[data-ai-completion]",
      },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    return [
      "mark",
      mergeAttributes(this.options.HTMLAttributes, HTMLAttributes, {
        "data-ai-completion": "",
      }),
      0,
    ];
  },

  addCommands() {
    return {
      setAiCompletion:
        (attributes) =>
        ({ commands, tr }) => {
          // Add meta to prevent history tracking during streaming
          tr.setMeta("addToHistory", false);
          return commands.setMark(this.name, attributes);
        },
      unsetAiCompletion:
        () =>
        ({ commands, tr }) => {
          // Add meta to prevent history tracking
          tr.setMeta("addToHistory", false);
          return commands.unsetMark(this.name);
        },
    };
  },
});
