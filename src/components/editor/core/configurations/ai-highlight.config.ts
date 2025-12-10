import { AIHighlight } from '@/components/editor/extensions/ai-highlight';

export const aiHighlightConfig = AIHighlight.configure({
  HTMLAttributes: {
    class: 'ai-highlight',
  },
});
