import type { ExtensionContext } from '@earendil-works/pi-coding-agent';
import { isAudioPlaybackAllowed, notifyUser, setExtensionStatus, speakText } from '../internals/index.js';

const STATUS_KEY = 'greeting';

export const GREETINGS = [
  'Ready when you are.',
  'What are we building today?',
  'All systems ready.',
  'Let us get to work.',
  'Standing by for your next move.'
] as const;

export function pickRandomGreeting(): string {
  return GREETINGS[Math.floor(Math.random() * GREETINGS.length)] ?? GREETINGS[0];
}

export async function speakWithSay(
  text: string,
  ctx: ExtensionContext,
  { signal, shutdownSignal }: { signal?: AbortSignal | undefined; shutdownSignal?: AbortSignal } = {}
): Promise<void> {
  notifyUser(ctx, `👋 ${text}`);
  const playbackSignal = signal ?? shutdownSignal;
  if (!isAudioPlaybackAllowed(playbackSignal)) return;

  const hasUI = ctx.hasUI;
  setExtensionStatus(ctx, STATUS_KEY, '🔊 greeting');
  try {
    await speakText(text, playbackSignal);
  } finally {
    if (hasUI && !shutdownSignal?.aborted) setExtensionStatus(ctx, STATUS_KEY, undefined);
  }
}
