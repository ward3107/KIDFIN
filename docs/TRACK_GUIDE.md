# AI track guide

`/#track` lets parents and students ask Kiwi about the AI track at Ironi A, Haifa.

- All answers are in `services/track/answers.ts` and come from the school's own
  track material. The guide picks the closest answer; it never writes a new one.
- Details the school has not published (cost, hours, teachers, admission criteria)
  get an explicit "not published yet, ask the school staff" reply.
- One tap starts a conversation: Kiwi greets, listens, answers and listens again. It
  ends on the button, on a goodbye, after three silent tries, or when the tab is
  hidden. The microphone is closed while Kiwi speaks.
- Kiwi uses large presenter gestures (`components/avatar/livelyMotion.ts`, the `lively`
  prop). They shrink when the visitor prefers reduced motion. Other Kiwi pages keep
  the calm motion.
- Typed questions stay on the page. Voice input starts only on a tap and uses the
  browser's own speech recognition, which may process audio on the browser
  vendor's servers. Browsers without it show typing and buttons only.
- A message about self-harm or being hurt gets a fixed reply that points to a trusted
  adult, ERAN (1201) and the police (100).

`/#track-live` is the OpenAI Realtime conversation with the same facts. It remains an
adult evaluation and uses the allowance described in [Kiwi Realtime](KIWI_REALTIME.md).
The guide links to it only while `GET /api/kiwi-realtime` reports that a call can start.

## Changing an answer

1. Edit `text` in `services/track/answers.ts`. Say "מסלול", never "כיתה", and
   "חטיבת הנעורים" for the audience, and do not mention the open evening: visitors
   know where they are. Set `speech` only if it is read differently.
2. Record what `trackSpeech` returns again and replace
   `public/audio/track/{id}.mp3`. Current recordings: ElevenLabs `eleven_v3`, voice
   "Dorian" (`78PjjWexGIq4QcuL1KBs`), mono 64 kbps, with `[warmly]` or `[excited]`
   before the text.
3. Add how people really ask it to `tests/trackAnswers.test.ts` and run `npm test`.

The answers about the four stations describe the event on 14 January 2027. Review them
afterwards.
