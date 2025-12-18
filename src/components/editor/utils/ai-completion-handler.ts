import type { Editor } from "@tiptap/react";
import { markdownToHTML } from "./markdown-to-html";

export interface AICompletionState {
  originalFrom: number;
  originalTo: number;
  mode: "insert" | "replace";
  completionStartPos: number;
  completionEndPos: number;
  originalText?: string;
}

/**
 * Insert or update streaming AI completion in the editor
 * This function handles progressive updates during streaming
 */
export function insertStreamingCompletion(
  editor: Editor,
  completion: string,
  state: AICompletionState
): AICompletionState {
  if (!completion) return state;

  const html = markdownToHTML(completion);
  const { mode, originalFrom, originalTo, completionStartPos, completionEndPos, originalText } = state;

  // Calculate the base insert position
  const insertPos = mode === "replace" ? originalFrom : originalTo;
  
  // Check if this is the first insertion (positions are equal)
  const isFirstInsertion = completionStartPos === completionEndPos;
  
  // Parse HTML content
  const element = document.createElement("div");
  element.innerHTML = html;
  const content = element.textContent || html;
  
  if (isFirstInsertion) {
    // First insertion
    const tr = editor.state.tr;
    tr.setMeta("addToHistory", false);
    
    // For replace mode, delete original selection first
    if (mode === "replace" && originalTo > originalFrom) {
      tr.delete(originalFrom, originalTo);
    }
    
    // Insert content
    tr.insertText(content, insertPos);
    
    // Calculate new end position
    const newEndPos = insertPos + content.length;
    
    // Apply AI highlight mark
    tr.addMark(
      insertPos,
      newEndPos,
      editor.state.schema.marks["ai-highlight"].create({ 
        color: "#c1ecf970",
        originalText: originalText
      })
    );
    
    editor.view.dispatch(tr);
    
    return {
      ...state,
      completionStartPos: insertPos,
      completionEndPos: newEndPos,
    };
  } else {
    // Subsequent updates - replace old content with new
    const tr = editor.state.tr;
    tr.setMeta("addToHistory", false);
    
    // Delete old content
    if (completionEndPos > completionStartPos) {
      tr.delete(completionStartPos, completionEndPos);
    }
    
    // Insert new content at the same start position
    tr.insertText(content, completionStartPos);
    
    // Calculate new end position based on the new content length
    const newEndPos = completionStartPos + content.length;
    
    // Apply AI highlight mark to the new content
    tr.addMark(
      completionStartPos,
      newEndPos,
      editor.state.schema.marks["ai-highlight"].create({ 
        color: "#c1ecf970",
        originalText: originalText
      })
    );
    
    editor.view.dispatch(tr);
    
    return {
      ...state,
      completionEndPos: newEndPos,
    };
  }
}

/**
 * Accept the AI completion and finalize it in the editor
 */
export function acceptCompletion(editor: Editor): void {
  // Remove the AI highlight mark
  const tr = editor.state.tr;
  tr.setMeta("addToHistory", true); // This should be added to history
  
  // Remove all ai-highlight marks
  tr.removeMark(0, editor.state.doc.nodeSize - 2, editor.state.schema.marks["ai-highlight"]);
  
  editor.view.dispatch(tr);
  editor.commands.focus();
}

/**
 * Discard the AI completion and restore the original content
 */
export function discardCompletion(
  editor: Editor,
  state: AICompletionState
): void {
  const { mode, originalFrom, originalTo, completionStartPos, completionEndPos } = state;
  
  const tr = editor.state.tr;
  tr.setMeta("addToHistory", false); // Discard shouldn't be in history
  
  // Delete the AI-generated completion
  if (completionStartPos < completionEndPos) {
    tr.delete(completionStartPos, completionEndPos);
  }
  
  // Remove all ai-highlight marks
  tr.removeMark(0, editor.state.doc.nodeSize - 2, editor.state.schema.marks["ai-highlight"]);
  
  editor.view.dispatch(tr);
  
  // Restore cursor position
  if (mode === "replace") {
    editor.commands.setTextSelection({ from: originalFrom, to: originalFrom });
  } else {
    editor.commands.setTextSelection({ from: originalTo, to: originalTo });
  }
  
  editor.commands.focus();
}

/**
 * Get the bounding coordinates of the AI highlight for positioning buttons
 */
export function getHighlightCoordinates(editor: Editor): { top: number; left: number } | null {
  const { state, view } = editor;
  const { doc, selection } = state;
  
  // Find the ai-highlight mark range
  let highlightStart: number | null = null;
  let highlightEnd: number | null = null;
  
  doc.descendants((node, pos) => {
    if (node.marks.find(mark => mark.type.name === "ai-highlight")) {
      if (highlightStart === null) {
        highlightStart = pos;
      }
      highlightEnd = pos + node.nodeSize;
    }
  });
  
  if (highlightStart === null || highlightEnd === null) {
    return null;
  }
  
  // Get coordinates of the end of the highlight
  const endCoords = view.coordsAtPos(highlightEnd);
  
  return {
    top: endCoords.top,
    left: endCoords.left,
  };
}

export function discardAIHighlight(editor: Editor) {
  const tr = editor.state.tr;
  
  // Find all ranges with ai-highlight
  const ranges: { from: number; to: number; originalText: string }[] = [];
  
  editor.state.doc.descendants((node, pos) => {
    const mark = node.marks.find(m => m.type.name === 'ai-highlight');
    if (mark) {
      ranges.push({
        from: pos,
        to: pos + node.nodeSize,
        originalText: mark.attrs.originalText || ""
      });
    }
  });
  
  // Process in reverse order to avoid position shifts
  for (let i = ranges.length - 1; i >= 0; i--) {
    const { from, to, originalText } = ranges[i];
    tr.delete(from, to);
    if (originalText) {
      tr.insertText(originalText, from);
    }
  }
  
  // Remove any remaining marks
  tr.removeMark(0, editor.state.doc.nodeSize - 2, editor.state.schema.marks["ai-highlight"]);

  editor.view.dispatch(tr);
}
