import React, { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { Mic, Send, Square, Volume2, VolumeX } from 'lucide-react';
import { AvatarBoundary } from '../avatar/AvatarBoundary';
import type { AvatarHandle } from '../avatar/avatarTypes';
import VasiaSignature from '../avatar/VasiaSignature';
import { useSpeechRecognition } from '../../hooks/useSpeechRecognition';
import {
  OPENING_QUESTIONS, findTrackAnswer, trackAnswer, trackAudioUrl, trackSpeech, type TrackAnswer,
} from '../../services/track/answers';
import './trackGuide.css';

const RobotAvatar = React.lazy(() => import('../avatar/RobotAvatar').then(m => ({ default: m.RobotAvatar })));

const GREETING = 'שלום! אני קיווי. מה תרצו לדעת על מסלול AI?';

/**
 * Kiwi answers questions about the AI track from approved, recorded answers.
 * Nothing typed here leaves the page and no paid service is called. Voice input
 * uses the browser's own speech recognition, only after the button is tapped.
 */
export default function TrackGuide() {
  const avatar = useRef<AvatarHandle>(null);
  const plainAudio = useRef<HTMLAudioElement | null>(null);
  const turn = useRef(0);
  const answerBox = useRef<HTMLDivElement>(null);
  const [asked, setAsked] = useState('');
  const [answer, setAnswer] = useState<TrackAnswer | null>(null);
  const [typed, setTyped] = useState('');
  const [speaking, setSpeaking] = useState(false);
  const [sound, setSound] = useState(true);
  const [liveReady, setLiveReady] = useState(false);

  const silence = useCallback(() => {
    turn.current += 1; // a clip that ends later must not touch the new state
    avatar.current?.stopSpeaking();
    plainAudio.current?.pause();
    plainAudio.current = null;
    setSpeaking(false);
  }, []);

  const say = (reply: TrackAnswer) => {
    silence();
    if (!sound) return;
    const mine = turn.current;
    const done = () => {
      if (mine !== turn.current) return;
      setSpeaking(false);
      avatar.current?.setConversation?.('idle');
    };
    setSpeaking(true);
    if (avatar.current) {
      avatar.current.setConversation?.('speaking');
      avatar.current.playClip(trackAudioUrl(reply.id), {
        expression: reply.id === 'support' ? 'neutral' : 'happy',
        fallbackText: trackSpeech(reply), lang: 'he-IL', onDone: done,
      });
      return;
    }
    // The robot is still loading or cannot be drawn: the answer is still heard.
    const audio = new Audio(trackAudioUrl(reply.id));
    plainAudio.current = audio;
    audio.onended = done;
    audio.onerror = done;
    void audio.play()?.catch(done);
  };

  const reply = (question: string, next: TrackAnswer) => {
    setAsked(question);
    setAnswer(next);
    say(next);
    // On a phone the question buttons can be well below the answer.
    answerBox.current?.scrollIntoView?.({ block: 'nearest' });
  };
  const ask = (question: string) => reply(question, findTrackAnswer(question));
  const recognition = useSpeechRecognition(ask, 'he');

  useEffect(() => silence, [silence]);

  // Leave the listening pose when the microphone closes without a question.
  const { listening } = recognition;
  useEffect(() => {
    if (!listening && !speaking) avatar.current?.setConversation?.('idle');
  }, [listening, speaking]);

  // The live conversation is offered only while it can really start. This check
  // is free: it reads the call allowance without using it.
  useEffect(() => {
    const abort = new AbortController();
    fetch('/api/kiwi-realtime', { signal: abort.signal, cache: 'no-store' })
      .then(async response => { if (response.ok && (await response.json()).ready === true) setLiveReady(true); })
      .catch(() => { /* stays hidden */ });
    return () => abort.abort();
  }, []);

  const toggleMic = () => {
    if (recognition.listening) { recognition.stop(); return; }
    silence();
    avatar.current?.setConversation?.('listening');
    recognition.start();
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const question = typed.trim();
    if (!question) return;
    if (recognition.listening) recognition.stop();
    setTyped('');
    ask(question);
  };

  const choices = answer ? answer.related : OPENING_QUESTIONS;
  const micError = recognition.error === 'not-allowed' || recognition.error === 'service-not-allowed'
    ? 'אין גישה למיקרופון. אפשר לכתוב את השאלה או לבחור מהרשימה.'
    : recognition.error && recognition.error !== 'aborted'
      ? 'לא שמעתי. אפשר לנסות שוב, לכתוב או לבחור שאלה.'
      : '';

  return <div className="track" dir="rtl" lang="he">
    <header className="track-header">
      <img src="/track/school-logo.png" alt="עירוני א׳ חיפה" width={372} height={233} />
      <h1>שאלו את קיווי על מסלול <bdi>AI</bdi></h1>
      <p>עירוני א׳ חיפה · חטיבת הנעורים · <bdi dir="ltr">2027–2028</bdi></p>
    </header>
    <main className="track-main">
      <div className="track-robot">
        <AvatarBoundary>
          <Suspense fallback={<div className="kiwi-avatar-fallback" aria-hidden="true">🤖</div>}>
            <RobotAvatar expressive ref={avatar} height="100%" />
          </Suspense>
        </AvatarBoundary>
      </div>
      <div className="track-talk">
        <div className="track-answer" ref={answerBox}>
          {asked && <p className="track-asked">{asked}</p>}
          <p className="track-reply" aria-live="polite">{answer ? answer.text : GREETING}</p>
          <div className="track-sound">
            {speaking && <button type="button" onClick={silence}><Square aria-hidden="true" size={16} />עצירה</button>}
            {answer && sound && !speaking && <button type="button" onClick={() => say(answer)}><Volume2 aria-hidden="true" size={18} />השמעה שוב</button>}
            <button type="button" aria-pressed={!sound} onClick={() => { if (sound) silence(); setSound(!sound); }}>
              {sound ? <VolumeX aria-hidden="true" size={18} /> : <Volume2 aria-hidden="true" size={18} />}
              {sound ? 'השתקת קיווי' : 'הפעלת הקול'}
            </button>
          </div>
        </div>
        <form className="track-ask" onSubmit={submit}>
          {recognition.supported && <button type="button" className="track-mic" data-listening={recognition.listening} onClick={toggleMic}>
            <Mic aria-hidden="true" size={22} />{recognition.listening ? 'קיווי מקשיב…' : 'דברו עם קיווי'}
          </button>}
          <div className="track-type">
            <input value={typed} onChange={event => setTyped(event.target.value)} maxLength={200} aria-label="שאלה לקיווי" placeholder="או כתבו שאלה" />
            <button type="submit" aria-label="שליחת השאלה"><Send aria-hidden="true" size={20} /></button>
          </div>
        </form>
        {micError && <p role="alert" className="track-error">{micError}</p>}
        <ul className="track-questions" aria-label="שאלות לבחירה">
          {choices.map(id => {
            const option = trackAnswer(id);
            const label = option.question ?? '';
            return <li key={id}><button type="button" onClick={() => reply(label, option)}>{label}</button></li>;
          })}
          {answer && <li><button type="button" className="track-all" onClick={() => { silence(); setAnswer(null); setAsked(''); }}>כל השאלות</button></li>}
        </ul>
        {liveReady && <a className="track-live" href="/#track-live">שיחה חופשית עם קיווי (הדגמה למבוגרים)</a>}
      </div>
    </main>
    <p className="track-note">קיווי הוא דמות של בינה מלאכותית, והתשובות כאן נכתבו מראש לפי המידע של המסלול. אין צורך לומר או לכתוב שם, טלפון או פרטים אישיים. בלחיצה על המיקרופון, זיהוי הדיבור נעשה בשירות של הדפדפן.</p>
    <VasiaSignature />
  </div>;
}
