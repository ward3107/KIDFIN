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
    text: 'מסלול AI הוא מסלול הדגל של עירוני א׳ חיפה לחטיבת הנעורים. בונים בו אתרים, משחקים ואפליקציות, יוצרים מוזיקה וסרטונים, ולומדים לעבוד עם בינה מלאכותית באחריות.',
    strong: ['מה זה מסלול', 'מה זה המסלול', 'על המסלול', 'מסלול הדגל', 'מה המסלול'],
    weak: ['מה זה', 'ספר לי', 'תסביר', 'מסלול', 'בינה מלאכותית'],
    related: ['first', 'build', 'coding'],
  },
  {
    id: 'learn',
    question: 'איך לומדים?',
    text: 'לומדים תוך כדי בנייה. קודם מתכננים רעיון וכותבים הנחיה ברורה ל־AI, אחר כך בונים, ובסוף בודקים ומשפרים. לומדים קצת, ומיד משתמשים במה שלמדנו.',
    strong: ['איך לומדים', 'מה לומדים', 'ילמדו', 'נלמד', 'לומדים', 'שיטת', 'תוכנית הלימודים', 'תכנית הלימודים'],
    weak: ['ללמוד', 'לימודים'],
    related: ['first', 'skills', 'build'],
  },
  {
    id: 'first',
    question: 'מה עושים במפגש הראשון?',
    text: 'מתחילים לבנות! כבר מהמפגש הראשון לומדים משהו קטן, מנסים אותו מיד, ואז בודקים מה יצא ומשפרים.',
    strong: ['מפגש ראשון', 'מפגש הראשון', 'במפגש הראשון', 'שיעור ראשון', 'שיעור הראשון', 'יום ראשון'],
    related: ['build', 'idea', 'friends'],
  },
  {
    id: 'skills',
    question: 'אילו מיומנויות מפתחים?',
    text: 'לומדים לזהות צורך, להגדיר למי הפתרון מיועד, ולכתוב הנחיות ברורות. ולומדים לבדוק: האם התוצאה נכונה, האם היא נגישה, והאם היא שומרת על פרטיות.',
    strong: ['מיומנויות', 'מיומנות', 'כישורים', 'יכולות', 'מה זה נותן', 'מה זה ייתן', 'מה ייצא', 'תורם', 'תועלת'],
    related: ['ownwork', 'safety', 'build'],
  },
  {
    id: 'ownwork',
    question: 'ה־AI לא עושה הכול במקומם?',
    text: 'לא. התלמידים הם אלה שחושבים ומחליטים. הם מתכננים את הרעיון, כותבים את ההנחיה, בודקים אם מה שה־AI כתב באמת נכון, ומשפרים.',
    strong: ['במקומם', 'במקומי', 'במקומו', 'במקומה', 'במקום התלמיד', 'במקום התלמידים', 'במקום הילד', 'במקום הילדים', 'מתעצלים', 'עצלנים', 'לבד לחשוב', 'לחשוב לבד', 'מחליף'],
    related: ['mistakes', 'skills', 'safety'],
  },
  {
    id: 'mistakes',
    question: 'ומה אם ה־AI טועה?',
    text: 'זה קורה, ולכן תמיד בודקים. מסתכלים על המקורות, על הקוד ועל התשובות, ואם משהו לא נכון, מתקנים. זה חלק חשוב ממה שלומדים.',
    strong: ['טועה', 'טעות', 'טעויות', 'לא נכון', 'ממציא', 'לסמוך'],
    related: ['safety', 'ownwork', 'game'],
  },
  {
    id: 'idea',
    question: 'אפשר לבנות את הרעיון שלי?',
    text: 'בטח! הכול מתחיל מרעיון. בעמדת המשחק, למשל, בוחרים נושא: חיות, ספורט, חיפה, או כל דבר אחר שאוהבים. ואז מסבירים ל־AI בדיוק מה רוצים.',
    strong: ['רעיון שלי', 'הרעיון שלי', 'רעיון משלי', 'לבחור נושא', 'לבחור מה', 'מה שאני רוצה', 'מה שבא לי'],
    weak: ['רעיון'],
    related: ['game', 'web', 'app'],
  },
  {
    id: 'friends',
    question: 'עובדים לבד או עם חברים?',
    text: 'בעמדות עובדים ביחד, בזוגות או בשלישיות. איך יעבדו בשיעורים של המסלול? על זה עוד לא פורסם מידע.',
    strong: ['חברים', 'חברות', 'חבר', 'חברה', 'לבד או', 'ביחד', 'בזוגות', 'קבוצה', 'קבוצות', 'צוותים'],
    weak: ['לבד'],
    related: ['stations', 'first', 'idea'],
  },
  {
    id: 'app',
    question: 'איך בונים אפליקציה?',
    text: 'מתחילים מרעיון: למי האפליקציה מיועדת, ומה עושים בה. אחר כך מתנסים בקוד, בעיצוב, בממשק ובמסד נתונים. ובסוף בודקים שהכול באמת עובד.',
    strong: ['אפליקציה', 'אפליקציות'],
    related: ['idea', 'coding', 'web'],
  },
  {
    id: 'build',
    question: 'מה אפשר לבנות?',
    text: 'המון דברים! אתרים, משחקים ואפליקציות, וגם מוזיקה וסרטוני אנימציה. בדרך מתנסים בקוד, בעיצוב, בממשקים, במסדי נתונים ובאוטומציה.',
    strong: ['לבנות', 'תוצרים', 'תוצר', 'פרויקט', 'פרויקטים', 'מסד נתונים', 'מסדי נתונים', 'אוטומציה'],
    weak: ['בונים', 'ליצור', 'יוצרים', 'עושים'],
    related: ['app', 'game', 'music', 'video'],
  },
  {
    id: 'audience',
    question: 'למי זה מיועד ומתי מתחילים?',
    text: 'המסלול מיועד לחטיבת הנעורים, לשנת הלימודים 2027–2028. את הפרטים המדויקים על השכבות ועל מועד הפתיחה תמסור הנהלת בית הספר.',
    speech: 'המסלול מיועד לחטיבת הנעורים, לשנת הלימודים אלפיים עשרים ושבע, אלפיים עשרים ושמונה. את הפרטים המדויקים על השכבות ועל מועד הפתיחה תמסור הנהלת בית הספר.',
    strong: ['למי', 'מיועד', 'מתאים', 'איזו שכבה', 'באיזו שכבה', 'שכבה', 'שכבות', 'גיל', 'גילאים', 'חטיבה', 'חטיבת', 'מתחיל', 'מתחילים', 'שנה הבאה', 'שנת'],
    related: ['admission', 'coding', 'skills'],
  },
  {
    id: 'coding',
    question: 'צריך לדעת לתכנת?',
    text: 'ממש לא! מתחילים מהבסיס ומתקדמים בהדרגה, אז המסלול מתאים גם למי שעוד לא תכנת אף פעם.',
    strong: ['לתכנת', 'תכנות', 'מתכנת', 'ניסיון', 'ידע קודם', 'ידע מוקדם', 'רקע', 'מתחילים בלי', 'קשה'],
    weak: ['קוד', 'לדעת'],
    related: ['first', 'admission', 'app'],
  },
  {
    id: 'admission',
    question: 'איך מתקבלים?',
    text: 'תהליך הקבלה עוד מחכה לאישור. ברגע שהוא יאושר, הנהלת בית הספר תמסור את כל הפרטים. בינתיים אפשר לשאול את צוות בית הספר.',
    strong: ['מתקבלים', 'להתקבל', 'קבלה', 'מתקבל', 'נרשמים', 'להירשם', 'הרשמה', 'רישום', 'מבחן כניסה', 'מיון', 'ראיון', 'תנאי'],
    related: ['interest', 'audience', 'coding'],
  },
  {
    id: 'interest',
    question: 'איך מביעים עניין?',
    text: 'טופס ההורים ייפתח אחרי אישור בית הספר. חשוב לדעת: הבעת עניין היא לא הרשמה, והיא לא מחייבת לכלום. בינתיים אפשר לדבר עם צוות בית הספר.',
    strong: ['טופס', 'הבעת עניין', 'מביעים עניין', 'להביע עניין', 'מתעניינים', 'מעוניינים', 'מעוניין', 'מעוניינת', 'להשאיר פרטים', 'ליצור קשר', 'יצירת קשר', 'טלפון', 'מייל'],
    related: ['admission', 'audience', 'what'],
  },
  {
    id: 'stations',
    question: 'מה עושים בעמדות?',
    text: 'יש ארבע עמדות: בונים אתר, יוצרים מוזיקה, מפתחים משחק ויוצרים סרטון. בכל עמדה יש משימה של ארבע עד חמש דקות, בזוגות או בשלישיות, עם מורה שמלווה אתכם.',
    strong: ['ערב פתוח', 'ערב הפתוח', 'הערב', 'עמדות', 'עמדה', 'יום הורים', 'יום פתוח', 'ינואר', 'תאריך'],
    weak: ['מתי'],
    related: ['web', 'music', 'game', 'video'],
  },
  {
    id: 'web',
    question: 'איך בונים אתר?',
    text: 'בוחרים רעיון, למשל מועדון, תחביב או אירוע, ומסבירים ל־AI למי האתר ומה יש בו. אחר כך משנים כותרת וצבע, ובודקים שהכפתור עובד. ככה לומדים להסביר בדיוק מה רוצים.',
    strong: ['אתר', 'אתרים', 'אינטרנט'],
    related: ['app', 'game', 'music'],
  },
  {
    id: 'music',
    question: 'איך יוצרים מוזיקה?',
    text: 'בוחרים סגנון, מצב רוח וקצב, ומתארים את המנגינה במשפט אחד. מקשיבים, משנים פרט אחד, ומשווים בין שתי הגרסאות. מילה אחת יכולה לשנות את כל המנגינה!',
    strong: ['מוזיקה', 'מוסיקה', 'שיר', 'שירים', 'מנגינה', 'מנגינות'],
    related: ['video', 'game', 'tools'],
  },
  {
    id: 'game',
    question: 'איך מפתחים משחק?',
    text: 'בוחרים נושא, ומבקשים מה־AI לבנות חידון עם שלוש שאלות וניקוד. משחקים, בודקים שהתשובות באמת נכונות, ומבקשים שינוי, למשל טיימר או צבעים חדשים.',
    strong: ['משחק', 'משחקים', 'חידון', 'גיימינג'],
    related: ['idea', 'web', 'mistakes'],
  },
  {
    id: 'video',
    question: 'איך יוצרים סרטון?',
    text: 'בוחרים סצנה ודמות, מחליטים איך הדמות זזה, ומשנים את המהירות. אחר כך משפרים עוד דבר אחד. ככה לומדים לתכנן סיפור קצר ולהחליט מה רואים ומתי.',
    strong: ['סרטון', 'סרטונים', 'סרט', 'וידאו', 'אנימציה', 'אנימציות'],
    related: ['music', 'web', 'tools'],
  },
  {
    id: 'tools',
    question: 'באילו כלי AI משתמשים?',
    text: 'בעמדות עובדים עם Claude ו־ChatGPT, ובמוזיקה עם Gemini. במסלול עצמו משתמשים רק בכלי AI שבית הספר אישר.',
    strong: ['כלים', 'כלי', 'תוכנה', 'תוכנות', 'claude', 'קלוד', 'chatgpt', 'chat gpt', 'gpt', 'צאט', 'גיפיטי', 'gemini', 'גמיני'],
    related: ['account', 'safety', 'music'],
  },
  {
    id: 'account',
    question: 'צריך חשבון AI אישי?',
    text: 'לא. בעמדות המורה מפעיל את החשבון, והתלמידים לא צריכים חשבון אישי ולא מזינים פרטים אישיים.',
    strong: ['חשבון', 'חשבונות', 'סיסמה', 'להתחבר'],
    related: ['safety', 'tools', 'stations'],
  },
  {
    id: 'safety',
    question: 'איך שומרים על בטיחות?',
    text: 'בטיחות היא חלק מכל דבר שבונים. משתמשים רק בכלי AI שבית הספר אישר, לא מזינים פרטים אישיים, ובודקים מקורות, קוד והרשאות. לומדים גם על זכויות יוצרים ועל אמינות מידע.',
    strong: ['בטיחות', 'בטוח', 'בטוחה', 'פרטיות', 'אחריות', 'מסוכן', 'סכנה', 'סכנות', 'הגנה', 'זכויות יוצרים', 'אמינות', 'פרטים אישיים', 'מעתיקים', 'העתקה'],
    related: ['account', 'ownwork', 'mistakes'],
  },
  {
    id: 'unpublished',
    text: 'על זה עוד לא פורסם מידע, ואני לא רוצה לנחש. הכי טוב לשאול את צוות בית הספר.',
    strong: ['עולה', 'עלות', 'מחיר', 'תשלום', 'לשלם', 'חינם', 'כסף', 'שעות', 'באיזו שעה', 'באיזה שעה', 'מערכת שעות', 'שיעורי בית', 'בגרות', 'ציון', 'ציונים', 'מי המורה', 'מי מלמד', 'מי המורים', 'כמה תלמידים', 'מחשב נייד', 'לפטופ', 'כתובת', 'איפה', 'חניה'],
    weak: ['כמה'],
    related: ['admission', 'audience', 'what'],
  },
  {
    id: 'kiwi',
    text: 'אני קיווי! רובוט של בינה מלאכותית, והמדריך שלכם במסלול. אני עונה לפי המידע של בית הספר, ומה שאני לא יודע, אני פשוט אומר.',
    strong: ['קיווי', 'מי אתה', 'מי את', 'רובוט', 'איך קוראים לך'],
    weak: ['שלום', 'היי', 'הי'],
    related: ['what', 'build', 'stations'],
  },
  {
    id: 'hello',
    text: 'היי, איזה כיף שבאתם! אני קיווי, ועל מסלול AI אפשר לשאול אותי כל דבר. אז מה מעניין אתכם?',
    strong: [],
    related: ['what', 'first', 'stations'],
  },
  {
    id: 'bye',
    text: 'בשמחה! היה לי כיף לדבר איתכם. אם תהיה עוד שאלה, אני כאן.',
    strong: ['להתראות', 'ביי', 'ביי ביי', 'סיימנו', 'זהו תודה'],
    weak: ['תודה', 'תודה רבה'],
    related: ['what', 'build', 'stations'],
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
    text: 'אופס, על זה אין לי תשובה בטוחה. אפשר לשאול אותי במילים אחרות, או לשאול את צוות בית הספר.',
    strong: [],
    related: ['what', 'first', 'stations'],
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

/** The question buttons that are always on the page. */
export const PARENT_QUESTIONS = ['what', 'audience', 'admission', 'skills', 'ownwork', 'safety', 'interest'];
export const STUDENT_QUESTIONS = ['first', 'build', 'coding', 'idea', 'friends', 'app', 'mistakes'];
