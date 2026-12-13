import type { ExtensionAPI } from '@earendil-works/pi-coding-agent';
import { Type } from 'typebox';
import { pickRandomGreeting, speakWithSay } from './speech.js';

/**
 * Registers the extension: speaks a random greeting via macOS `say` on
 * session start, and registers a `greet` tool for on-demand greetings.
 *
 * @param pi - Subscribes to lifecycle events and registers tools.
 * @param speak - Speaking strategy; overridable so tests avoid audio.
 */
export default function greetingExtension(pi: ExtensionAPI, speak: typeof speakWithSay = speakWithSay): void {
  let startupSpeech: AbortController | undefined;

  pi.on('session_shutdown', () => {
    startupSpeech?.abort();
    startupSpeech = undefined;
  });

  pi.on('session_start', (event, ctx) => {
    if (event.reason !== 'startup' && event.reason !== 'new') return;
    startupSpeech?.abort();
    startupSpeech = new AbortController();
    // Start speech in the background and cancel it when Pi shuts down the session.
    void speak(pickRandomGreeting(), ctx, { shutdownSignal: startupSpeech.signal });
  });

  pi.registerTool({
    name: 'greet',
    label: 'Greet',
    description: 'Greet the user aloud with a randomly selected spoken greeting using macOS text-to-speech.',
    promptSnippet: 'Greet the user aloud with a random spoken greeting',
    promptGuidelines: ['Use greet when the user asks to be greeted.'],
    parameters: Type.Object({}),
    // eslint-disable-next-line max-params -- signature is mandated by ToolDefinition.execute in @earendil-works/pi-coding-agent, not under this module's control
    async execute(_toolCallId, _params, signal, _onUpdate, ctx) {
      const greeting = `${pickRandomGreeting()}...`;
      await speak(greeting, ctx, { signal });
      return {
        content: [{ type: 'text' as const, text: `Greeted the user aloud: "${greeting}"` }],
        details: { greeting }
      };
    }
  });
}
