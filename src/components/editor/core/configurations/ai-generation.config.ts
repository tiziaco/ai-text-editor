import { AiGeneration } from "../../extensions/ai-generation/ai-generation";
import { AiCompletion } from "../../extensions/ai-generation/ai-completion-mark";

/**
 * AI Generation Extension Configuration
 * Provides AI-powered content generation with streaming support
 */
export const aiGenerationConfig = AiGeneration.configure({
  timeout: 60000, // 60 seconds
});

/**
 * AI Completion Mark Configuration
 * Marks AI-generated content for review (green highlight)
 */
export const aiCompletionConfig = AiCompletion.configure({
  HTMLAttributes: {},
});
