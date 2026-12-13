import { afterEach, describe, expect, it, vi } from 'vitest';
import type { ExtensionContext } from '@earendil-works/pi-coding-agent';
import * as audio from '../internals/index.js';
import { GREETINGS, pickRandomGreeting, speakWithSay } from './speech.js';

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

function createFakeContext(overrides: {
  hasUI: boolean;
  notifications?: Array<[string, string | undefined]>;
  statusCalls?: Array<[string, string | undefined]>;
}): ExtensionContext {
  const notifications = overrides.notifications ?? [];
  const statusCalls = overrides.statusCalls ?? [];
  return {
    hasUI: overrides.hasUI,
    ui: {
      notify: (message: string, type?: string) => notifications.push([message, type]),
      setStatus: (key: string, text: string | undefined) => statusCalls.push([key, text])
    }
  } as unknown as ExtensionContext;
}

describe('pickRandomGreeting', () => {
  it('should always return a member of GREETINGS', () => {
    for (let attempt = 0; attempt < 50; attempt++) {
      expect(GREETINGS).toContain(pickRandomGreeting());
    }
  });
});

describe('speakWithSay', () => {
  it('should notify ctx.ui with the greeting text when the extension has UI', async () => {
    const notifications: Array<[string, string | undefined]> = [];
    const ctx = createFakeContext({ hasUI: true, notifications });

    // An already-aborted signal guarantees speakWithSay returns before
    // spawning `say`, so this test never produces audio.
    await speakWithSay('hello', ctx, { signal: AbortSignal.abort() });

    expect(notifications).toEqual([['👋 hello', 'info']]);
  });

  it('should not notify when the extension has no UI', async () => {
    const notifications: Array<[string, string | undefined]> = [];
    const ctx = createFakeContext({ hasUI: false, notifications });

    await speakWithSay('hello', ctx, { signal: AbortSignal.abort() });

    expect(notifications).toEqual([]);
  });

  it.each([false, true])('should finish without accessing a stale context with UI=%s', async hasUI => {
    vi.spyOn(audio, 'isAudioPlaybackAllowed').mockReturnValue(true);
    vi.spyOn(audio, 'speakText').mockResolvedValue(undefined);
    const controller = new AbortController();
    let active = true;
    const ctx = {
      ...createFakeContext({ hasUI }),
      get hasUI() {
        if (!active) throw new Error('Extension context is stale');
        return hasUI;
      }
    };

    const speaking = speakWithSay('hello', ctx, { shutdownSignal: controller.signal });
    if (hasUI) controller.abort();
    active = false;

    await expect(speaking).resolves.toBeUndefined();
  });

  it('should clear the speaking status when a greet tool call is cancelled', async () => {
    vi.spyOn(audio, 'isAudioPlaybackAllowed').mockReturnValue(true);
    vi.spyOn(audio, 'speakText').mockResolvedValue(undefined);
    const controller = new AbortController();
    const statusCalls: Array<[string, string | undefined]> = [];
    const ctx = createFakeContext({ hasUI: true, statusCalls });

    const speaking = speakWithSay('hello', ctx, { signal: controller.signal });
    controller.abort();
    await speaking;

    expect(statusCalls).toEqual([
      ['greeting', '🔊 greeting'],
      ['greeting', undefined]
    ]);
  });

  it('should resolve without throwing when the signal is already aborted', async () => {
    const ctx = createFakeContext({ hasUI: false });

    await expect(speakWithSay('hello', ctx, { signal: AbortSignal.abort() })).resolves.toBeUndefined();
  });
});

describe('speakWithSay with playback suppressed', () => {
  it.each(['MOSHI_CLIENT', 'REMOTE_CLIENT'])('should show the greeting silently when %s is 1', async flag => {
    vi.stubEnv('MOSHI_CLIENT', undefined);
    vi.stubEnv('REMOTE_CLIENT', undefined);
    vi.stubEnv(flag, '1');
    const speakText = vi.spyOn(audio, 'speakText').mockResolvedValue(undefined);
    const notifications: Array<[string, string | undefined]> = [];
    const statusCalls: Array<[string, string | undefined]> = [];
    const ctx = createFakeContext({ hasUI: true, notifications, statusCalls });

    expect(audio.isAudioPlaybackSuppressed()).toBe(true);
    await speakWithSay('hello', ctx);

    expect(notifications).toEqual([['👋 hello', 'info']]);
    expect(statusCalls).toEqual([]);
    expect(speakText).not.toHaveBeenCalled();
  });
});
