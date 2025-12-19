# AI Generation Extension Suite

A complete AI-powered content generation system with streaming support, preview mode, and accept/reject workflow.

### Architecture

The AI generation system consists of three main components:

1. **AI Highlight Mark** (`ai-highlight.ts`) - Blue highlight for selected context
2. **AI Completion Mark** (`ai-completion-mark.ts`) - Green highlight for generated content
3. **AI Generation Extension** (`ai-generation/`) - Core logic and commands

### Features

- ✅ Streaming AI responses with real-time updates
- ✅ Separate visual indicators for context vs completion
- ✅ Accept/reject workflow for generated content
- ✅ Proper transaction and history management
- ✅ Position tracking during concurrent edits
- ✅ Error handling and recovery
- ✅ Extension storage for state management

### Usage

#### Generate AI Content

```typescript
import { useEditor } from '@tiptap/react';

const editor = useEditor();

// Generate with prompt
editor.commands.aiGenerate({
  prompt: 'Write about TypeScript',
  option: 'improve', // or 'fix', 'shorter', 'longer', 'continue', 'zap'
  mode: 'replace', // or 'insert'
  onComplete: () => console.log('Done!'),
  onError: (error) => console.error(error),
});
```

#### Accept or Reject AI Completion

```typescript
// Accept the AI-generated content
editor.commands.aiAccept();

// Reject and restore original content
editor.commands.aiReject();

// Clear AI state without restoring
editor.commands.aiClear();
```

#### Check AI State

```typescript
// Access extension storage
const storage = editor.extensionStorage.aiGeneration;

if (storage.isStreaming) {
  console.log('AI is generating...');
}

if (storage.error) {
  console.error('AI error:', storage.error);
}

if (storage.completionState) {
  console.log('Active completion:', storage.completionState);
}
```

#### Visual Indicators

- **Blue highlight** (`ai-highlight`): Shows the original selected text
- **Green highlight with pulse** (`ai-completion`): Shows AI-generated content

### Integration

The extensions are configured in `/src/components/editor/core/configurations/` and registered in `/src/components/editor/core/editor.tsx`:

```typescript
import {
  aiHighlightConfig,
  aiCompletionConfig,
  aiGenerationConfig,
} from './configurations';

const editor = useEditor({
  extensions: [
    // ... other extensions
    aiHighlightConfig,
    aiCompletionConfig,
    aiGenerationConfig,
  ],
});
```

### File Structure

```
extensions/
├── ai-highlight.ts                    # Context highlighting mark
├── ai-generation/
│   ├── index.ts                       # Barrel export
│   ├── types.ts                       # TypeScript interfaces
│   ├── ai-completion-mark.ts          # Completion highlighting mark
│   ├── ai-generation.ts               # Main extension with commands
│   └── ai-provider.ts                 # API communication & streaming
└── README.md
```

### API Options Reference

#### AI Generation Options

| Option | Description | Mode |
|--------|-------------|------|
| `improve` | Improve writing quality | `replace` |
| `fix` | Fix grammar and spelling | `replace` |
| `shorter` | Make text more concise | `replace` |
| `longer` | Expand the text | `replace` |
| `continue` | Continue writing | `insert` |
| `zap` | Custom command | `replace` |

### Creating a Custom Extension

1. Create a new file for your extension (e.g., `my-extension.ts`)
2. Define the extension using Tiptap's API
3. Create a configuration file in `core/configurations/`
4. Export from `core/configurations/index.ts`
5. Add to the extensions array in `core/editor.tsx`

### Best Practices

- **State Management**: Always use extension storage, not React state
- **Transactions**: Use `tr.setMeta('addToHistory', false)` for preview changes
- **Position Tracking**: Let the extension handle position updates automatically
- **Error Handling**: Provide `onError` callbacks for user feedback
- **Cleanup**: Use `aiClear()` to reset state between operations

## Resources

- [Tiptap Extension Guide](https://tiptap.dev/guide/custom-extensions)
- [Tiptap API Reference](https://tiptap.dev/api/extensions)

