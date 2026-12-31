import React from 'react';
import VasiaSignature from './VasiaSignature';
import { useTranslation } from 'react-i18next';
import { MascotConversation } from './MascotConversation';
import { TalkConversation } from './TalkConversation';
const RealtimeConversation = React.lazy(() => import('./RealtimeConversation'));

/**
 * Kiwi's standalone room. The root opens the realtime robot; the other routes
 * retain the scripted conversation, hands-free demo and avatar preview.
 *
 * DEFAULT (root URL) = the funded Realtime adult evaluation with Kiwi.
 * No access code and no language picker: one tap on "start" (needed for the
 * microphone) and Kiwi talks and responds freely in the speaker's language.
 *
 * Other routes:
 * - "…/#demo": hands-free showcase — Kiwi plays a sample conversation by itself,
 *   with the child's answers shown on screen (no microphone needed).
 * - "…/#scripted": the interactive scripted robot (mic or typing).
 * - "…/#track-live": the same Realtime conversation, limited to the AI track facts.
 * - "…/#live": Gemini audio turns (BETA); falls back to the scripted robot if
 *   unavailable.
 */
export const RobotRoom: React.FC = () => {
  const { i18n } = useTranslation();
  const ar = (i18n.language || 'he').startsWith('ar');
  const hash = typeof window !== 'undefined' ? window.location.hash : '';
  const routeIs = (name: string) => new RegExp(`(?:^|[#/])${name}$`).test(hash);
  // Hands-free showcase: Kiwi talks through a sample conversation by itself.
  const showcase = routeIs('demo');
  // Default (and "#realtime"): the funded Realtime conversation. The interactive
  // scripted flow stays at #scripted / #live.
  const realtimeDemo = !showcase && !routeIs('scripted') && !routeIs('live');

  // The alternate Gemini route can fall back to the scripted conversation.
  const wantsLive = routeIs('live');
  const [mode, setMode] = React.useState<'live' | 'scripted'>(
    wantsLive ? 'live' : 'scripted',
  );

  // Keep the complete character visible on phones while giving it a proper
  // stage on larger screens. The surrounding page can scroll on short screens.
  const [avatarHeight, setAvatarHeight] = React.useState(420);
  React.useEffect(() => {
    const resize = () => {
      const mobile = window.innerWidth < 768;
      const next = mobile
        ? Math.min(Math.max(window.innerHeight * 0.4, 260), 400)
        : Math.min(Math.max(Math.min(window.innerHeight * 0.7, window.innerWidth * 0.52), 440), 700);
      setAvatarHeight(Math.round(next));
    };
    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  return (
    <div
      dir="rtl"
      className={realtimeDemo ? 'kiwi-room-root' : 'relative flex min-h-dvh w-full flex-col items-center justify-start overflow-x-hidden overflow-y-auto bg-gradient-to-b from-indigo-100 via-indigo-50 to-purple-100 px-3 py-2 lg:justify-center lg:px-5'}
    >
      {mode === 'live' && (
        <div className="absolute top-2 left-1/2 z-10 -translate-x-1/2 rounded-full bg-amber-400/90 px-3 py-1 text-xs font-bold text-amber-950 shadow">
          {ar ? 'صوت مباشر (تجريبي)' : 'קול חי (בטא)'}
        </div>
      )}

      <div className={realtimeDemo ? 'kiwi-room-mount' : 'mx-auto w-full max-w-md'}>
        {showcase ? (
          <MascotConversation height={avatarHeight} autoStart bare demo />
        ) : realtimeDemo ? <RealtimeConversation guide={routeIs('track-live') ? 'track' : undefined} /> : mode === 'live' ? (
          <TalkConversation
            height={avatarHeight}
            bare
            onFallback={() => setMode('scripted')}
          />
        ) : (
          <MascotConversation height={avatarHeight} autoStart bare />
        )}
      </div>
      <VasiaSignature />
    </div>
  );
};

export default RobotRoom;
