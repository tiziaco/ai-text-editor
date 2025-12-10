# Custom Tiptap Extensions

This folder contains custom Tiptap extensions that extend the editor's functionality.

## AI Highlight Extension

Custom extension for highlighting text during AI operations.

### Features

- Visual feedback during AI text generation/editing
- Customizable highlight color (default: `#c1ecf970`)
- Keyboard shortcut: `Cmd/Ctrl + Shift + H`
- Automatic cleanup when AI operation completes

### Usage

```typescript
import { addAIHighlight, removeAIHighlight } from './ai-highlight';

// Add highlight with default color
addAIHighlight(editor);

// Add highlight with custom color
addAIHighlight(editor, '#ffff00');

// Remove all AI highlights
removeAIHighlight(editor);
```

### Integration

The extension is configured in `/src/components/editor/core/configurations/ai-highlight.config.ts` and registered in the editor at `/src/components/editor/core/editor.tsx`.

## Creating a Custom Extension

1. Create a new file for your extension (e.g., `my-extension.ts`)
2. Define the extension using Tiptap's API
3. Create a configuration file in `core/configurations/`
4. Export from `core/configurations/index.ts`
5. Add to the extensions array in `core/editor.tsx`

## Example Structure

```
extensions/
├── ai-highlight.ts           # AI highlighting extension
└── README.md
```

## Resources

- [Tiptap Extension Guide](https://tiptap.dev/guide/custom-extensions)
- [Tiptap API Reference](https://tiptap.dev/api/extensions)

