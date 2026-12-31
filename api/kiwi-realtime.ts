import { inspectRealtime, reserveRealtime } from '../server/realtimeAdmission';
import { realtimeInstructions, type RealtimeLanguage } from '../services/live/realtimePersona';
import { trackInstructions } from '../services/track/persona';

export const config = { runtime: 'edge' };

const json = (error: string, status: number) => new Response(JSON.stringify({ error }), {
  status,
  headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
});

/** Public demo: paid call creation requires an atomic, non-renewing server debit.
 * The browser's five-minute timer is UX only; see docs/KIWI_REALTIME.md.
 */
export default async function handler(req: Request): Promise<Response> {
  if (process.env.KIWI_REALTIME_ENABLED !== 'true') return json('not_configured', 503);
  const apiKey = process.env.OPENAI_API_KEY;
  const redis = process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;
  const origins = (process.env.KIWI_REALTIME_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean);
  if (!apiKey || !redis || !redisToken || !origins.length) return json('not_configured', 503);
  if (req.method === 'GET') {
    const origin = req.headers.get('origin');
    if (origin && !origins.includes(origin)) return json('forbidden', 403);
    const readiness = await inspectRealtime(redis, redisToken);
    if (readiness === 'unprovisioned') return json('budget_not_configured', 503);
    if (readiness === 'exhausted') return json('budget_exhausted', 429);
    if (readiness === 'limited') return json('rate_limited', 429);
    if (readiness !== 'allowed') return json('temporarily_unavailable', 503);
    return new Response(JSON.stringify({ ready: true }), {
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
    });
  }
  if (req.method !== 'POST') return json('method_not_allowed', 405);
  if (!origins.includes(req.headers.get('origin') || '')) return json('forbidden', 403);
  if (!req.headers.get('content-type')?.startsWith('application/json')) return json('bad_request', 400);
  // Bound the body while reading; do not trust Content-Length supplied by a client.
  const reader = req.body?.getReader();
  if (!reader) return json('bad_request', 400);
  let size = 0;
  const chunks: Uint8Array[] = [];
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 40_000) { await reader.cancel(); return json('too_large', 413); }
      chunks.push(value);
    }
    const bytes = new Uint8Array(size);
    let offset = 0;
    for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length; }
    const payload = JSON.parse(new TextDecoder().decode(bytes));
    if (typeof payload.sdp !== 'string' || !payload.sdp.startsWith('v=0') || payload.sdp.length > 32_000 || !['he', 'ar', 'en', 'ru'].includes(payload.lang)) return json('bad_request', 400);
    // Only a known guide name is accepted; its instructions stay on the server.
    if (payload.guide !== undefined && payload.guide !== 'track') return json('bad_request', 400);
    const language = payload.lang as RealtimeLanguage;
    const micProfile = payload.micProfile === 'near_field' ? 'near_field' : 'far_field';
    const session = {
      type: 'realtime', model: process.env.OPENAI_REALTIME_MODEL || 'gpt-realtime-2.1',
      instructions: payload.guide === 'track' ? trackInstructions(language) : realtimeInstructions(language),
      output_modalities: ['audio'], max_output_tokens: 420,
      tools: [{
        type: 'function',
        name: 'show_reply_options',
        description: 'Show two to four short reply choices in the speaker\'s current language. Speak every exact choice label aloud, in the same order, in the spoken reply before calling this tool.',
        parameters: {
          type: 'object',
          properties: {
            options: {
              type: 'array',
              minItems: 2,
              maxItems: 4,
              items: {
                type: 'object',
                properties: {
                  label: { type: 'string', maxLength: 80, description: 'A brief answer in the current spoken language, ideally 2–5 words.' },
                },
                required: ['label'],
                additionalProperties: false,
              },
            },
          },
          required: ['options'],
          additionalProperties: false,
        },
      }],
      tool_choice: 'auto',
      audio: {
        input: {
          // Phones/headsets use close-talk filtering; laptops and room mics use
          // far-field filtering. The client sends only this two-value hint.
          noise_reduction: { type: micProfile },
          turn_detection: {
            type: 'semantic_vad',
            // Young children pause, stretch sounds and restart phrases often.
            // Low eagerness gives them room to finish the thought instead of
            // treating every hesitation as the end of a turn.
            eagerness: 'low',
            // The browser decides when a detected turn is meaningful enough to
            // interrupt Kiwi. This prevents coughs, laughs and tiny vocalisations
            // from cancelling playback while preserving real barge-in.
            create_response: false,
            interrupt_response: false,
          },
        },
        output: { voice: 'marin' },
      },
    };
    const form = new FormData();
    form.set('sdp', payload.sdp);
    form.set('session', JSON.stringify(session));
    // Reserve only after validation, immediately before the only paid operation.
    // No refunds or retries: a timeout may still mean the provider created a call.
    const admission = await reserveRealtime(redis, redisToken);
    if (admission === 'limited') return json('rate_limited', 429);
    if (admission === 'exhausted') return json('budget_exhausted', 429);
    if (admission === 'unprovisioned') return json('budget_not_configured', 503);
    if (admission !== 'allowed') return json('temporarily_unavailable', 503);
    const upstream = await fetch('https://api.openai.com/v1/realtime/calls', {
      method: 'POST', headers: { Authorization: `Bearer ${apiKey}` }, body: form,
      signal: AbortSignal.timeout(20_000),
    });
    if (!upstream.ok) return json('voice_service_unavailable', 502);
    return new Response(await upstream.text(), {
      headers: { 'Content-Type': 'application/sdp', 'Cache-Control': 'no-store' },
    });
  } catch { return json('session_failed', 502); }
}
