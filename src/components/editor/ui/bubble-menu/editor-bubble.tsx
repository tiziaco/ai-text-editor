import { isNodeSelection } from "@tiptap/react";
import { BubbleMenu } from '@tiptap/react/menus'
import type { BubbleMenuProps } from "@tiptap/react/menus";
import { forwardRef, useMemo } from "react";
import type { ReactNode } from "react";
import { useRequiredEditor } from "@/hooks/use-required-editor";

export interface EditorBubbleProps extends Omit<BubbleMenuProps, "editor"> {
  readonly children: ReactNode;
}

export const EditorBubble = forwardRef<HTMLDivElement, EditorBubbleProps>(
  ({ children, ...rest }, ref) => {
    const editor = useRequiredEditor();

    const bubbleMenuProps: Omit<BubbleMenuProps, "children"> = useMemo(() => {
      const shouldShow: BubbleMenuProps["shouldShow"] = ({ editor, state }) => {
        const { selection } = state;
        const { empty } = selection;

        // don't show bubble menu if:
        // - the editor is not editable
        // - the selected node is an image
        // - the selection is empty
        // - the selection is a node selection (for drag handles)
        if (!editor.isEditable || editor.isActive("image") || empty || isNodeSelection(selection)) {
          return false;
        }
        return true;
      };

      return {
        shouldShow,
        editor,
        options: {
          ...rest.options,
        },
        ...rest,
      };
    }, [editor, rest]);

    if (!editor) return null;

    return (
      // Wrapping div is required for proper unmounting with Tiptap 3.x
      // See: https://github.com/ueberdosis/tiptap/issues/2658
      // This will be fixed in Tiptap 3.0.0+ when Tippy.js is replaced
      <div ref={ref}>
        <BubbleMenu {...bubbleMenuProps}>{children}</BubbleMenu>
      </div>
    );
  },
);

EditorBubble.displayName = "EditorBubble";

export default EditorBubble;
