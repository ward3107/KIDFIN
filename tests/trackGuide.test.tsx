import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import '../i18n';
import TrackGuide from '../components/track/TrackGuide';
import { trackAnswer } from '../services/track/answers';

const { playClip, stopSpeaking } = vi.hoisted(() => ({ playClip: vi.fn(), stopSpeaking: vi.fn() }));
vi.mock('../components/avatar/RobotAvatar', () => ({
  RobotAvatar: React.forwardRef(function Robot(_props: object, ref) {
    React.useImperativeHandle(ref, () => ({ playClip, stopSpeaking, setConversation: vi.fn() }));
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
    fireEvent.click(screen.getByRole('button', { name: 'צריך לדעת לתכנת?' }));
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
});
