import React, { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { Mic, Send, Square, Volume2, VolumeX } from 'lucide-react';
import { AvatarBoundary } from '../avatar/AvatarBoundary';
import type { AvatarHandle } from '../avatar/avatarTypes';
import VasiaSignature from '../avatar/VasiaSignature';
import { useSpeechRecognition } from '../../hooks/useSpeechRecognition';
import {
  PARENT_QUESTIONS, STUDENT_QUESTIONS, findTrackAnswer, trackAnswer, trackAudioUrl, trackSpeech, type TrackAnswer,
} from '../../services/track/answers';
import './trackGuide.css';

const RobotAvatar = React.lazy(() => import('../avatar/RobotAvatar').then(m => ({ default: m.RobotAvatar })));

const STATIONS = [
  { id: 'web', title: 'בונים אתר' },
  { id: 'music', title: 'יוצרים מוזיקה' },
  { id: 'game', title: 'מפתחים משחק' },
  { id: 'video', title: 'יוצרים סרטון' },
];
/** Stop listening after this many silent tries in a row. */
const SILENT_TRIES = 3;
const MIC_BLOCKED = ['not-allowed', 'service-not-allowed', 'audio-capture', 'language-not-supported', 'network'];

/**
 * Kiwi answers questions about the AI track from approved, recorded answers.
 * Nothing typed here leaves the page and no paid service is called.
 *
 * One tap starts a conversation: Kiwi greets, listens, answers and listens
 * again until the visitor ends it, says goodbye or stays silent. The microphone
 * is never open while Kiwi speaks, so Kiwi does not answer its own voice.
 */
export default function TrackGuide() {
  const avatar = useRef<AvatarHandle>(null);
  const plainAudio = useRef<HTMLAudioElement | null>(null);
  const turn = useRef(0);
  const silentTries = useRef(0);
  const greeted = useRef(false);
  const answerBox = useRef<HTMLDivElement>(null);
  const [asked, setAsked] = useState('');
  const [answer, setAnswer] = useState<TrackAnswer | null>(null);
  const [typed, setTyped] = useState('');
  const [speaking, setSpeaking] = useState(false);
  const [talking, setTalking] = useState(false);
  const [sound, setSound] = useState(true);
  const [notice, setNotice] = useState('');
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
      if (reply.id === 'hello' || reply.id === 'bye' || reply.id === 'kiwi') avatar.current.playGesture('wave');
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
    silentTries.current = 0;
    setNotice('');
    setAsked(question);
    setAnswer(next);
    if (next.id === 'bye') setTalking(false);
    say(next);
    // On a phone the question buttons can be well below the answer.
    answerBox.current?.scrollIntoView?.({ block: 'nearest', behavior: 'smooth' });
  };
  const ask = (question: string) => reply(question, findTrackAnswer(question));
  const recognition = useSpeechRecognition(ask, 'he');
  const { listening, error, start: openMic, stop: closeMic } = recognition;

  const choose = (id: string) => {
    if (listening) closeMic();
    const option = trackAnswer(id);
    reply(option.question ?? '', option);
  };

  const endTalk = useCallback((message = '') => {
    setTalking(false);
    setNotice(message);
    closeMic();
    silence();
  }, [closeMic, silence]);

  useEffect(() => silence, [silence]);

  // The conversation loop: whenever nobody is speaking, listen.
  useEffect(() => {
    if (listening || speaking) return;
    if (!talking) { avatar.current?.setConversation?.('idle'); return; }
    if (error && MIC_BLOCKED.includes(error)) {
      endTalk('אין גישה למיקרופון. אפשר לכתוב את השאלה או לבחור מהרשימה.');
      return;
    }
    if (silentTries.current >= SILENT_TRIES) {
      endTalk('לא שמעתי שאלה, אז הפסקתי להקשיב. לחצו על המיקרופון כדי להמשיך.');
      return;
    }
    const wait = window.setTimeout(() => {
      silentTries.current += 1;
      avatar.current?.setConversation?.('listening');
      openMic();
    }, 250);
    return () => window.clearTimeout(wait);
  }, [talking, listening, speaking, error, openMic, endTalk]);

  // Never keep a microphone open in a tab nobody is looking at.
  useEffect(() => {
    const hidden = () => { if (document.hidden) endTalk(); };
    document.addEventListener('visibilitychange', hidden);
    return () => document.removeEventListener('visibilitychange', hidden);
  }, [endTalk]);

  // Before anyone asks, Kiwi waves now and then to invite people over.
  useEffect(() => {
    if (answer || talking) return;
    const wave = () => avatar.current?.playGesture('wave');
    const first = window.setTimeout(wave, 1800);
    const again = window.setInterval(wave, 9000);
    return () => { window.clearTimeout(first); window.clearInterval(again); };
  }, [answer, talking]);

  // The live conversation is offered only while it can really start. This check
  // is free: it reads the call allowance without using it.
  useEffect(() => {
    const abort = new AbortController();
    fetch('/api/kiwi-realtime', { signal: abort.signal, cache: 'no-store' })
      .then(async response => { if (response.ok && (await response.json()).ready === true) setLiveReady(true); })
      .catch(() => { /* stays hidden */ });
    return () => abort.abort();
  }, []);

  const pressMic = () => {
    silentTries.current = 0;
    setNotice('');
    if (talking && listening) { endTalk(); return; }
    if (talking) { silence(); return; } // interrupt Kiwi; the loop opens the mic
    setTalking(true);
    if (greeted.current || answer) { silence(); return; }
    greeted.current = true;
    setAnswer(trackAnswer('hello'));
    say(trackAnswer('hello'));
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const question = typed.trim();
    if (!question) return;
    if (listening) closeMic();
    setTyped('');
    ask(question);
  };

  const mode = speaking ? 'speaking' : talking ? 'listening' : 'idle';
  const micLabel = !talking ? 'דברו איתי' : speaking ? 'רגע, יש לי שאלה' : 'אני מקשיב…';
  const questionList = (title: string, ids: string[], className: string) => <section className={`track-list ${className}`}>
    <h2>{title}</h2>
    <ul>{ids.map(id => <li key={id}>
      <button type="button" aria-current={answer?.id === id || undefined} onClick={() => choose(id)}>{trackAnswer(id).question}</button>
    </li>)}</ul>
  </section>;

  return <div className="track" dir="rtl" lang="he" data-mode={mode}>
    <header className="track-header">
      <img src="/track/school-logo.png" alt="עירוני א׳ חיפה" width={372} height={233} />
    </header>
    <main>
      <div className="track-stage">
        <div className="track-title">
          <h1>מסלול <bdi>AI</bdi></h1>
          <p>עירוני א׳ חיפה, חטיבת הנעורים, <bdi dir="ltr">2027–2028</bdi></p>
        </div>
        {questionList('הורים שואלים', PARENT_QUESTIONS, 'track-parents')}
        <div className="track-robot">
          <AvatarBoundary>
            <Suspense fallback={<div className="kiwi-avatar-fallback" aria-hidden="true">🤖</div>}>
              <RobotAvatar expressive lively interactive={false} ref={avatar} height="100%" />
            </Suspense>
          </AvatarBoundary>
        </div>
        {questionList('תלמידים שואלים', STUDENT_QUESTIONS, 'track-students')}
        <div className="track-talk">
          <div className="track-answer" ref={answerBox}>
            {asked && <p className="track-asked">{asked}</p>}
            <p className="track-reply" aria-live="polite">{answer ? answer.text : 'שלום, אני קיווי! שאלו אותי על המסלול.'}</p>
            {answer && answer.related.length > 0 && <ul className="track-next" aria-label="אפשר גם לשאול">
              {answer.related.map(id => <li key={id}><button type="button" onClick={() => choose(id)}>{trackAnswer(id).question}</button></li>)}
            </ul>}
          </div>
          <form className="track-ask" onSubmit={submit}>
            {recognition.supported && <button type="button" className="track-mic" onClick={pressMic}>
              <Mic aria-hidden="true" size={26} />{micLabel}
            </button>}
            <div className="track-type">
              <input value={typed} onChange={event => setTyped(event.target.value)} maxLength={200} aria-label="שאלה לקיווי" placeholder="או כתבו שאלה" />
              <button type="submit" aria-label="שליחת השאלה"><Send aria-hidden="true" size={20} /></button>
            </div>
          </form>
          {notice && <p role="alert" className="track-notice">{notice}</p>}
          <div className="track-sound">
            {(speaking || talking) && <button type="button" onClick={() => endTalk()}><Square aria-hidden="true" size={16} />{talking ? 'סיום השיחה' : 'עצירה'}</button>}
            {answer && sound && !speaking && !talking && <button type="button" onClick={() => say(answer)}><Volume2 aria-hidden="true" size={18} />השמעה שוב</button>}
            <button type="button" aria-pressed={!sound} onClick={() => { if (sound) silence(); setSound(!sound); }}>
              {sound ? <VolumeX aria-hidden="true" size={18} /> : <Volume2 aria-hidden="true" size={18} />}
              {sound ? 'השתקת קיווי' : 'הפעלת הקול'}
            </button>
            {liveReady && <a href="/#track-live">שיחה חופשית עם קיווי (הדגמה למבוגרים)</a>}
          </div>
        </div>
      </div>
      <section className="track-stations">
        <h2>ארבע עמדות. מה תרצו ליצור?</h2>
        <ul>{STATIONS.map(({ id, title }) => <li key={id}><button type="button" onClick={() => choose(id)}>
          <img src={`/track/${id}.webp`} alt="" width={560} height={313} loading="lazy" />
          <span>{title}</span>
        </button></li>)}</ul>
      </section>
    </main>
    <footer className="track-footer">
      <p>קיווי הוא דמות של בינה מלאכותית, והתשובות כאן נכתבו מראש לפי המידע של המסלול. אין צורך לומר או לכתוב שם, טלפון או פרטים אישיים. כשהמיקרופון פתוח, זיהוי הדיבור נעשה בשירות של הדפדפן.</p>
      <VasiaSignature />
    </footer>
  </div>;
}
