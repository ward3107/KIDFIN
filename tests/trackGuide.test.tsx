import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import '../i18n';
import TrackGuide from '../components/track/TrackGuide';
import { trackAnswer } from '../services/track/answers';

const { playClip, stopSpeaking, playGesture } = vi.hoisted(() => ({ playClip: vi.fn(), stopSpeaking: vi.fn(), playGesture: vi.fn() }));
vi.mock('../components/avatar/RobotAvatar', () => ({
  RobotAvatar: React.forwardRef(function Robot(_props: object, ref) {
    React.useImperativeHandle(ref, () => ({ playClip, stopSpeaking, playGesture, setConversation: vi.fn() }));
    return <div>robot</div>;
  }),
}));

const ready = (ok: boolean) => vi.fn().mockResolvedValue({ ok, json: async () => (ok ? { ready: true } : { error: 'budget_exhausted' }) });
beforeEach(() => vi.stubGlobal('fetch', ready(false)));
afterEach(() => { vi.unstubAllGlobals(); vi.clearAllMocks(); });

const type = (text: string) => {
  fireEvent.change(screen.getByLabelText('שאלה לקיווי'), { target: { value: text } });
  fireEvent.click(screen.getByRole('button', { name: 'שליחת השאלה' }));
};

describe('AI track guide', () => {
  it('answers a tapped question in text and with its recording', async () => {
    render(<TrackGuide />);
    await screen.findByText('robot');
    fireEvent.click(screen.getAllByRole('button', { name: 'צריך לדעת לתכנת?' })[0]);
    expect(screen.getByText(trackAnswer('coding').text)).toBeInTheDocument();
    expect(playClip.mock.calls[0][0]).toBe('/audio/track/coding.mp3');
  });

  it('answers a typed question without sending it anywhere', async () => {
    render(<TrackGuide />);
    await screen.findByText('robot');
    type('כמה זה עולה?');
    expect(screen.getByText(trackAnswer('unpublished').text)).toBeInTheDocument();
    expect(vi.mocked(fetch).mock.calls.map(([url]) => url)).toEqual(['/api/kiwi-realtime']);
  });

  it('stays quiet when muted and ignores a clip that ends late', async () => {
    render(<TrackGuide />);
    await screen.findByText('robot');
    type('מה לומדים?');
    type('יש משחקים?');
    React.act(() => playClip.mock.calls[0][1].onDone());
    expect(screen.getByRole('button', { name: 'עצירה' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'השתקת קיווי' }));
    playClip.mockClear();
    type('איך מתקבלים?');
    expect(playClip).not.toHaveBeenCalled();
    expect(screen.getByText(trackAnswer('admission').text)).toBeInTheDocument();
  });

  it('offers the live conversation only while it can start', async () => {
    const { unmount } = render(<TrackGuide />);
    await screen.findByText('robot');
    expect(screen.queryByRole('link', { name: /שיחה חופשית/ })).not.toBeInTheDocument();
    unmount();
    vi.stubGlobal('fetch', ready(true));
    render(<TrackGuide />);
    expect(await screen.findByRole('link', { name: /שיחה חופשית/ })).toHaveAttribute('href', '/#track-live');
  });

  describe('spoken conversation', () => {
    class Recognition {
      static last: Recognition;
      onresult: ((event: object) => void) | null = null;
      onerror: ((event: object) => void) | null = null;
      onend: (() => void) | null = null;
      start = vi.fn();
      stop = vi.fn();
      abort = vi.fn();
      constructor() { Recognition.last = this; }
    }
    const hear = (text: string) => React.act(() => {
      Recognition.last.onresult?.({ results: [[{ transcript: text }]] });
      Recognition.last.onend?.();
    });
    const clipEnds = () => React.act(() => { playClip.mock.lastCall![1].onDone(); });
    const wait = (ms = 300) => React.act(() => { vi.advanceTimersByTime(ms); });
    const start = async () => {
      vi.stubGlobal('SpeechRecognition', Recognition);
      render(<TrackGuide />);
      await screen.findByText('robot');
      vi.useFakeTimers();
      fireEvent.click(screen.getByRole('button', { name: 'דברו איתי' }));
    };
    afterEach(() => vi.useRealTimers());

    it('greets, listens, answers and listens again after one tap', async () => {
      await start();
      expect(playClip.mock.lastCall![0]).toBe('/audio/track/hello.mp3');
      wait();
      expect(Recognition.last.start).not.toHaveBeenCalled(); // never while Kiwi speaks
      clipEnds(); wait();
      expect(Recognition.last.start).toHaveBeenCalledTimes(1);
      hear('איך מתקבלים?');
      expect(playClip.mock.lastCall![0]).toBe('/audio/track/admission.mp3');
      wait();
      expect(Recognition.last.start).toHaveBeenCalledTimes(1);
      clipEnds(); wait();
      expect(Recognition.last.start).toHaveBeenCalledTimes(2);
    });

    it('ends on goodbye', async () => {
      await start();
      clipEnds(); wait();
      hear('תודה רבה');
      clipEnds(); wait();
      expect(Recognition.last.start).toHaveBeenCalledTimes(1);
      expect(screen.getByRole('button', { name: 'דברו איתי' })).toBeInTheDocument();
    });

    it('stops listening after repeated silence', async () => {
      await start();
      clipEnds();
      for (let i = 0; i < 5; i++) {
        wait();
        React.act(() => { Recognition.last.onerror?.({ error: 'no-speech' }); Recognition.last.onend?.(); });
      }
      expect(Recognition.last.start).toHaveBeenCalledTimes(3);
      expect(screen.getByRole('alert')).toHaveTextContent('הפסקתי להקשיב');
    });

    it('explains a blocked microphone and does not retry', async () => {
      await start();
      clipEnds(); wait();
      React.act(() => { Recognition.last.onerror?.({ error: 'not-allowed' }); Recognition.last.onend?.(); });
      wait(2000);
      expect(Recognition.last.start).toHaveBeenCalledTimes(1);
      expect(screen.getByRole('alert')).toHaveTextContent('אין גישה למיקרופון');
    });
  });
});
