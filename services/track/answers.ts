/**
 * What Kiwi may say about the AI track (מסלול AI) at Ironi A, Haifa.
 *
 * This is the single source for both the no-cost guide (/#track) and the live
 * voice persona (/#track-live). Every fact comes from the school-facing
 * material (landing page, parents' handout, station sheets). Do not add a fact
 * the school has not confirmed; send the question to the school staff instead.
 *
 * Wording rules: the programme is "מסלול", never "כיתה"; the audience is
 * "חטיבת הנעורים".
 *
 * Changing `text` or `speech` also means re-recording public/audio/track/{id}.mp3.
 */
export interface TrackAnswer {
  id: string;
  /** Short question shown as a button. Omitted for replies that are not offered. */
  question?: string;
  text: string;
  /** Spelling for the recording and browser voice where it differs from `text`. */
  speech?: string;
  /** Distinctive words: enough on their own to choose this answer. */
  strong: string[];
  /** General words: decide only when nothing distinctive was said. */
  weak?: string[];
  /** Questions offered next. */
  related: string[];
}

export const TRACK_ANSWERS: TrackAnswer[] = [
  {
    id: 'what',
    question: 'מה זה מסלול AI?',
    text: 'מסלול AI הוא מסלול הדגל של עירוני א׳ חיפה לחטיבת הנעורים. בונים בו אתרים, משחקים ואפליקציות, יוצרים מדיה ולומדים לעבוד עם בינה מלאכותית באחריות.',
    strong: ['מה זה מסלול', 'מה זה המסלול', 'על המסלול', 'מסלול הדגל', 'מה המסלול'],
    weak: ['מה זה', 'ספר לי', 'תסביר', 'מסלול', 'בינה מלאכותית'],
    related: ['learn', 'build', 'coding'],
  },
  {
    id: 'learn',
    question: 'איך לומדים?',
    text: 'לומדים דרך בנייה, כבר מהמפגש הראשון. קודם מתכננים רעיון וכותבים הנחיה ברורה ל־AI, אחר כך בונים תוצר, ובסוף בודקים ומשפרים. בכל פעם לומדים מעט ומיישמים מיד.',
    strong: ['איך לומדים', 'מה לומדים', 'ילמדו', 'נלמד', 'לומדים', 'שיטת', 'תוכנית הלימודים', 'תכנית הלימודים', 'מיומנויות'],
    weak: ['ללמוד', 'לימודים'],
    related: ['build', 'coding', 'safety'],
  },
  {
    id: 'build',
    question: 'מה אפשר לבנות?',
    text: 'אפשר לבנות אתרים, משחקים ואפליקציות, וליצור מוזיקה וסרטוני אנימציה. מתנסים בקוד, בעיצוב, בממשקים, במסדי נתונים ובאוטומציה.',
    strong: ['לבנות', 'תוצרים', 'תוצר', 'אפליקציה', 'אפליקציות', 'פרויקט', 'פרויקטים', 'מסד נתונים', 'מסדי נתונים', 'אוטומציה'],
    weak: ['בונים', 'ליצור', 'יוצרים', 'עושים'],
    related: ['web', 'game', 'music', 'video'],
  },
  {
    id: 'audience',
    question: 'למי זה מיועד ומתי מתחילים?',
    text: 'המסלול מיועד לחטיבת הנעורים, לשנת הלימודים 2027–2028. פרטים מדויקים על השכבות ועל מועד הפתיחה יימסרו על ידי הנהלת בית הספר.',
    speech: 'המסלול מיועד לחטיבת הנעורים, לשנת הלימודים אלפיים עשרים ושבע, אלפיים עשרים ושמונה. פרטים מדויקים על השכבות ועל מועד הפתיחה יימסרו על ידי הנהלת בית הספר.',
    strong: ['למי', 'מיועד', 'מתאים', 'איזו שכבה', 'באיזו שכבה', 'שכבה', 'שכבות', 'גיל', 'גילאים', 'חטיבה', 'חטיבת', 'מתחיל', 'מתחילים', 'שנה הבאה', 'שנת'],
    related: ['admission', 'coding', 'evening'],
  },
  {
    id: 'coding',
    question: 'צריך לדעת לתכנת?',
    text: 'לא צריך ניסיון קודם. הלמידה הדרגתית, ומתאימה גם למי שטרם התנסה בתכנות.',
    strong: ['לתכנת', 'תכנות', 'מתכנת', 'ניסיון', 'ידע קודם', 'ידע מוקדם', 'רקע', 'מתחילים בלי', 'קשה'],
    weak: ['קוד', 'לדעת'],
    related: ['learn', 'admission', 'account'],
  },
  {
    id: 'admission',
    question: 'איך מתקבלים?',
    text: 'תהליך הקבלה והפרטים הסופיים יימסרו על ידי הנהלת בית הספר לאחר אישורם. אפשר לשאול על כך את צוות בית הספר בערב הפתוח.',
    strong: ['מתקבלים', 'להתקבל', 'קבלה', 'מתקבל', 'נרשמים', 'להירשם', 'הרשמה', 'רישום', 'מבחן כניסה', 'מיון', 'ראיון', 'תנאי'],
    related: ['interest', 'audience', 'evening'],
  },
  {
    id: 'interest',
    question: 'איך מביעים עניין?',
    text: 'טופס ההורים ייפתח לאחר אישור בית הספר. הבעת עניין אינה הרשמה ואינה התחייבות. בינתיים אפשר לגשת אלינו בערב הפתוח.',
    strong: ['טופס', 'הבעת עניין', 'מביעים עניין', 'להביע עניין', 'מתעניינים', 'מעוניינים', 'מעוניין', 'מעוניינת', 'להשאיר פרטים', 'ליצור קשר', 'יצירת קשר', 'טלפון', 'מייל'],
    related: ['evening', 'admission', 'what'],
  },
  {
    id: 'evening',
    question: 'מה קורה בערב הפתוח?',
    text: 'הערב הפתוח מתקיים ב־14 בינואר 2027. יש בו ארבע עמדות: בונים אתר, יוצרים מוזיקה, מפתחים משחק ויוצרים סרטון. בכל עמדה משימה של ארבע עד חמש דקות, בזוגות או בשלישיות ובהנחיית מורה.',
    speech: 'הערב הפתוח מתקיים בארבעה עשר בינואר. יש בו ארבע עמדות: בונים אתר, יוצרים מוזיקה, מפתחים משחק, ויוצרים סרטון. בכל עמדה משימה של ארבע עד חמש דקות, בזוגות או בשלישיות, ובהנחיית מורה.',
    strong: ['ערב פתוח', 'ערב הפתוח', 'הערב', 'עמדות', 'עמדה', 'יום הורים', 'יום פתוח', 'ינואר', 'תאריך'],
    weak: ['מתי'],
    related: ['web', 'music', 'game', 'video'],
  },
  {
    id: 'web',
    question: 'איך בונים אתר?',
    text: 'בוחרים רעיון, למשל מועדון, תחביב או אירוע, ומסבירים ל־AI למי האתר ומה יש בו. אחר כך משנים כותרת וצבע, ובודקים שהכפתור עובד. ככה לומדים להסביר בדיוק מה רוצים.',
    strong: ['אתר', 'אתרים', 'אינטרנט'],
    related: ['game', 'music', 'video'],
  },
  {
    id: 'music',
    question: 'איך יוצרים מוזיקה?',
    text: 'בוחרים סגנון, מצב רוח וקצב, ומתארים את המנגינה במשפט אחד. מקשיבים, משנים פרט אחד, ומשווים בין שתי הגרסאות. ככה לומדים איך תיאור מדויק משנה את התוצאה.',
    strong: ['מוזיקה', 'מוסיקה', 'שיר', 'שירים', 'מנגינה', 'מנגינות'],
    related: ['video', 'game', 'tools'],
  },
  {
    id: 'game',
    question: 'איך מפתחים משחק?',
    text: 'בוחרים נושא, ומבקשים מה־AI לבנות חידון עם שלוש שאלות וניקוד. משחקים, בודקים שהתשובות באמת נכונות, ומבקשים שינוי אחד. ככה לומדים לבדוק את מה שה־AI כתב.',
    strong: ['משחק', 'משחקים', 'חידון', 'גיימינג'],
    related: ['web', 'video', 'coding'],
  },
  {
    id: 'video',
    question: 'איך יוצרים סרטון?',
    text: 'בוחרים סצנה ודמות, מחליטים איך הדמות זזה, ומשנים את המהירות. אחר כך משפרים דבר אחד. ככה לומדים לתכנן סיפור קצר ולהחליט מה רואים ומתי.',
    strong: ['סרטון', 'סרטונים', 'סרט', 'וידאו', 'אנימציה', 'אנימציות'],
    related: ['music', 'web', 'tools'],
  },
  {
    id: 'tools',
    question: 'באילו כלי AI משתמשים?',
    text: 'בעמדות של הערב הפתוח עובדים עם Claude ו־ChatGPT, ובמוזיקה עם Gemini. במסלול משתמשים בכלי AI שאושרו על ידי בית הספר.',
    strong: ['כלים', 'כלי', 'תוכנה', 'תוכנות', 'claude', 'קלוד', 'chatgpt', 'chat gpt', 'gpt', 'צאט', 'גיפיטי', 'gemini', 'גמיני'],
    related: ['account', 'safety', 'music'],
  },
  {
    id: 'account',
    question: 'צריך חשבון AI אישי?',
    text: 'בערב הפתוח לא צריך חשבון אישי. הפעילות היא בהנחיית מורה, והמורה מפעיל את החשבון.',
    strong: ['חשבון', 'חשבונות', 'סיסמה', 'להתחבר'],
    related: ['safety', 'tools', 'evening'],
  },
  {
    id: 'safety',
    question: 'איך שומרים על בטיחות?',
    text: 'בטיחות היא חלק מהפיתוח. משתמשים רק בכלי AI שאושרו על ידי בית הספר, לא מזינים פרטים אישיים, ובודקים מקורות, קוד והרשאות. לומדים גם על זכויות יוצרים ועל אמינות מידע.',
    strong: ['בטיחות', 'בטוח', 'בטוחה', 'פרטיות', 'אחריות', 'מסוכן', 'סכנה', 'סכנות', 'הגנה', 'זכויות יוצרים', 'אמינות', 'פרטים אישיים', 'מעתיקים', 'העתקה'],
    related: ['account', 'tools', 'learn'],
  },
  {
    id: 'unpublished',
    text: 'על זה עוד לא פורסם מידע, ואני לא רוצה לנחש. הכי טוב לשאול את צוות בית הספר, גם בערב הפתוח.',
    strong: ['עולה', 'עלות', 'מחיר', 'תשלום', 'לשלם', 'חינם', 'כסף', 'שעות', 'באיזו שעה', 'באיזה שעה', 'מערכת שעות', 'שיעורי בית', 'בגרות', 'ציון', 'ציונים', 'מי המורה', 'מי מלמד', 'מי המורים', 'כמה תלמידים', 'מחשב נייד', 'לפטופ', 'כתובת', 'איפה', 'חניה'],
    weak: ['כמה'],
    related: ['admission', 'evening', 'what'],
  },
  {
    id: 'kiwi',
    text: 'אני קיווי, רובוט של בינה מלאכותית והמדריך שלכם במסלול. אני עונה על שאלות לפי המידע של בית הספר, ומה שאני לא יודע, אני אומר שאני לא יודע.',
    strong: ['קיווי', 'מי אתה', 'מי את', 'רובוט', 'איך קוראים לך'],
    weak: ['שלום', 'היי', 'הי'],
    related: ['what', 'build', 'evening'],
  },
  {
    id: 'support',
    text: 'זה נשמע קשה, וחשוב לא להישאר עם זה לבד. דברו עכשיו עם הורה, יועצת או מבוגר שאתם סומכים עליו. אפשר גם להתקשר לער״ן בטלפון 1201, בכל שעה. בסכנה מיידית מתקשרים למשטרה, 100.',
    speech: 'זה נשמע קשה, וחשוב לא להישאר עם זה לבד. דברו עכשיו עם הורה, יועצת, או מבוגר שאתם סומכים עליו. אפשר גם להתקשר לעֵרָן בטלפון אחת, שתיים, אפס, אחת, בכל שעה. בסכנה מיידית מתקשרים למשטרה, מאה.',
    strong: ['להתאבד', 'התאבדות', 'למות', 'לפגוע בעצמי', 'פוגע בעצמי', 'פוגעת בעצמי', 'מרביצים לי', 'מרביץ לי', 'פוגעים בי', 'פוגע בי', 'מתעללים', 'מאיימים עלי', 'חרם'],
    related: [],
  },
  {
    id: 'fallback',
    text: 'על זה אין לי תשובה בטוחה. אפשר לנסות לשאול אחרת, לבחור שאלה מהרשימה, או לשאול את צוות בית הספר.',
    strong: [],
    related: ['what', 'learn', 'evening'],
  },
];

const BY_ID = new Map(TRACK_ANSWERS.map(answer => [answer.id, answer]));

export const trackAnswer = (id: string): TrackAnswer => {
  const answer = BY_ID.get(id);
  if (!answer) throw new Error(`Unknown track answer: ${id}`);
  return answer;
};

/** What the recorded voice (or the browser voice, as a fallback) reads. */
export const trackSpeech = (answer: TrackAnswer): string =>
  (answer.speech ?? answer.text).replace(/\bAI\b/g, 'A.I.').replace(/א׳/g, 'אָלֶף');

export const trackAudioUrl = (id: string): string => `/audio/track/${id}.mp3`;

const normalize = (text: string): string =>
  text
    .toLowerCase()
    .replace(/[\u0591-\u05bd\u05bf-\u05c7]/g, '') // niqqud and cantillation, not maqaf
    .replace(/['"׳״`’]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();

// Hebrew glues "and/the/in/to/from/that" onto the next word.
const says = (heard: string, phrase: string): boolean =>
  new RegExp(`(?:^| )[והבלכמש]{0,3}${normalize(phrase)}(?= |$)`, 'u').test(heard);

const STRONG = 10;

/** Pick the approved answer that best fits a free question. Never invents one. */
export const findTrackAnswer = (question: string): TrackAnswer => {
  const heard = normalize(question);
  // Distress always wins over any word about the track in the same sentence.
  const support = trackAnswer('support');
  if (support.strong.some(phrase => says(heard, phrase))) return support;
  // Unpublished details (price, hours) win too: "how much does the game track
  // cost" must not be answered with a description of games.
  const unpublished = trackAnswer('unpublished');
  if (unpublished.strong.some(phrase => says(heard, phrase))) return unpublished;

  let best = trackAnswer('fallback');
  let bestScore = 0;
  for (const answer of TRACK_ANSWERS) {
    const score =
      answer.strong.filter(phrase => says(heard, phrase)).reduce((sum, phrase) => sum + STRONG * phrase.split(' ').length, 0) +
      (answer.weak ?? []).filter(phrase => says(heard, phrase)).length;
    if (score > bestScore) { best = answer; bestScore = score; }
  }
  return best;
};

/** The question buttons shown before anything is asked. */
export const OPENING_QUESTIONS = ['what', 'learn', 'build', 'audience', 'coding', 'admission', 'evening', 'safety'];
