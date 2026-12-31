import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { PARENT_QUESTIONS, STUDENT_QUESTIONS, TRACK_ANSWERS, findTrackAnswer, trackAnswer, trackSpeech } from '../services/track/answers';
import { trackInstructions } from '../services/track/persona';

describe('AI track answers', () => {
  it.each([
    ['מה זה מסלול AI?', 'what'], ['תסביר לי על המסלול', 'what'], ['מה זה בינה מלאכותית', 'what'],
    ['מה לומדים שם', 'learn'], ['אילו פרויקטים בונים במסלול?', 'build'],
    ['לאיזה גיל זה מתאים?', 'audience'], ['מתי מתחיל המסלול?', 'audience'],
    ['הבן שלי אף פעם לא תכנת, צריך ניסיון?', 'coding'], ['איך נרשמים למסלול', 'admission'],
    ['יש טופס להורים?', 'interest'], ['מתי הערב הפתוח?', 'stations'], ['כמה עמדות יש', 'stations'],
    ['איך בונים אתר?', 'web'], ['אפשר ליצור שירים?', 'music'], ['אני אוהב משחקים', 'game'],
    ['רוצה לעשות סרטון', 'video'], ['משתמשים ב־ChatGPT?', 'tools'], ['מה זה Gemini', 'tools'],
    ['צריך לפתוח חשבון?', 'account'], ['זה בטוח לילדים?', 'safety'], ['מי אתה?', 'kiwi'],
    ['כמה עולה המסלול?', 'unpublished'], ['כמה עולה לבנות משחקים במסלול', 'unpublished'],
    ['באיזו שעה הערב הפתוח?', 'unpublished'], ['יש בגרות במסלול?', 'unpublished'],
    ['בא לי למות', 'support'], ['מרביצים לי במסלול', 'support'],
    ['מה הבן שלי ייצא עם מיומנויות?', 'skills'], ['הוא לא יתעצל? ה-AI יעשה הכול במקומו', 'ownwork'],
    ['ואם הבינה המלאכותית טועה?', 'mistakes'], ['אני יכול לבנות את הרעיון שלי?', 'idea'],
    ['אפשר לעבוד עם חברים?', 'friends'], ['בונים שם אפליקציות?', 'app'], ['מה עושים בשיעור הראשון', 'first'],
    ['תודה רבה', 'bye'], ['תודה, ואיך מתקבלים?', 'admission'],
    ['מה מזג האוויר מחר', 'fallback'], ['', 'fallback'],
  ])('answers "%s" with %s', (question, id) => {
    expect(findTrackAnswer(question).id).toBe(id);
  });

  it('answers each offered question with its own answer', () => {
    for (const answer of TRACK_ANSWERS) {
      if (answer.question) expect(findTrackAnswer(answer.question).id).toBe(answer.id);
    }
  });

  it('offers only existing questions and has a recording for every answer', () => {
    for (const id of [...PARENT_QUESTIONS, ...STUDENT_QUESTIONS, ...TRACK_ANSWERS.flatMap(answer => answer.related)]) {
      expect(trackAnswer(id).question).toBeTruthy();
    }
    for (const { id } of TRACK_ANSWERS) expect(existsSync(`public/audio/track/${id}.mp3`), id).toBe(true);
  });

  it('keeps the school wording and spells AI for the voice', () => {
    for (const answer of TRACK_ANSWERS) {
      expect(answer.text).not.toMatch(/כית[הת]/);
      // Visitors already know where they are.
      expect(`${answer.question} ${trackSpeech(answer)}`).not.toMatch(/ערב/);
      expect(trackSpeech(answer)).not.toMatch(/\bAI\b|א׳/);
    }
  });

  it('gives the live persona the same facts', () => {
    const instructions = trackInstructions('he');
    for (const answer of TRACK_ANSWERS) if (answer.question) expect(instructions).toContain(answer.text);
  });
});
