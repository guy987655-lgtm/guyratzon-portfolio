import type { Project } from "../types";

/**
 * Shown through real screens captured locally (no live link). Never mention people, the club or opponents here.
 */
export const highlights: Project = {
  slug: "highlights",
  title: { he: "עורך סרטוני כדורגל", en: "Football Highlights Editor" },
  tagline: {
    he: "הופך צילום של משחק לסרטון אישי לכל שחקן ולתקציר ערוך",
    en: "Turns match footage into a personal reel for every player and an edited recap",
  },
  depth: "full",
  realScreens: true,
  stack: ["Python", "ffmpeg", "JavaScript", "TypeScript", "React", "Remotion", "Vite", "Claude Code", "Gemini"],
  builtAt: "2026-12-09",
  usage: {
    he: "כלי שבניתי בדצמבר 2026 ונמצא בשימוש קבוע. הוא גם עורר התעניינות מקבוצות אחרות.",
    en: "A tool I built in December 2026 that is in regular use. It has also drawn interest from other teams.",
  },
  interfaceLocales: ["he"],
  cardFact: {
    he: "מ-408 קליפים גולמיים ל-150 סרטונים ערוכים",
    en: "From 408 raw clips to 150 finished videos",
  },
  overview: {
    he: "מערכת מקומית שמקבלת קליפים ממצלמת משחקים ומחזירה שני דברים: סרטון אישי לכל שחקן, ותקציר ערוך של כל משחק עם פס תוצאה, כיתובים ומוזיקה. היא נבנתה לקבוצת כדורגל אחת, ורצה כולה על המחשב שלי עד לרגע ההעלאה.",
    en: "A local system that takes clips from a match camera and returns two things: a personal reel for every player, and an edited recap of each match with a score bar, captions and music. It was built for one football team and runs entirely on my computer until the moment of upload.",
  },
  peek: [
    {
      he: "עורך תיוג אחד לכל מהלך: מה קרה, מי היה מעורב, ולאילו סרטונים הוא נכנס.",
      en: "One tagging editor for every play: what happened, who was involved, and which videos it goes into.",
    },
    {
      he: "מעבדת עיצוב חיה: מזיזים מחוון ורואים את הסרטון משתנה, בלי לרנדר.",
      en: "A live design lab: move a slider and watch the video change, with no render.",
    },
    {
      he: "בדיקת QA בשישה שלבים העלתה 21 ממצאים. 14 תוקנו, והשאר מתועדים עם הסיבה.",
      en: "A six-stage QA pass raised 21 findings. 14 were fixed, and the rest are documented with the reason.",
    },
  ],
  problem: {
    he: "המצלמה מסמנת בעיטות ושערים לבד, אבל מה שהיה לי ביד הוא כ-50 קליפים של 25 שניות לכל משחק, בלי לדעת מי השחקן בכל אחד. מזה רציתי להגיע לסרטון אישי ולתקציר שנראה כמו שידור.\n\nעריכה ידנית לא מחזיקה מעמד: כל משחק חדש נוגע בתקציר שלו, בסרט שמאחד את כל המשחקים, ובסרטון של כל מי ששיחק.",
    en: "The camera marks shots and goals by itself, but what I had in hand was about 50 clips of 25 seconds per match, with no way to tell who the player was in each one. From that I wanted to reach a personal reel, and a recap that looks like a broadcast.\n\nManual editing doesn't hold up: every new match touches its own recap, the film that joins all the matches, and the reel of everyone who played.",
  },
  approach: {
    he: "כל קליפ הופך למהלך אחד. סקריפט ב-Python מאחד כפילויות, כמו בעיטה ושער של אותו רגע, וחותך זמן מת. בעורך אני קובע מה קרה, מי היה מעורב ולאן המהלך הולך: לתקציר, לסרטון האישי או לשום מקום. מהתיוג הזה נבנים כל הסרטונים.\n\nאת המראה אני מכוון במעבדה נפרדת שנבנתה ב-React וב-Remotion: כרטיסי שחקן, מעברים, פס תוצאה, ומוזיקה שנחלשת כשיש רעש מהמגרש. אפשר לקבוע ברירת מחדל לכל הסרטונים, ולחרוג ממנה בסרטון אחד.\n\nאת הקוד כתב Claude Code. כל השאר שלי: הרעיון, האפיון, הפלואו, בחירת המודל ועוצמת החשיבה, והתיקונים. כתבתי 17 אפיונים בעזרת PRD Generator, סקיל שבניתי. שני סקילים נוספים שלי שימשו לתמונות הכרטיסים ולהעברת הקשר בין שיחות ארוכות. העבודה התקדמה בשלבים, וכל שלב חיכה לאישור שלי.",
    en: "Every clip becomes one play. A Python script merges duplicates, such as a shot and a goal from the same moment, and trims dead time. In the editor I set what happened, who was involved, and where the play goes: the recap, the personal reel, or nowhere. Every video is built from that tagging.\n\nI tune the look in a separate lab built with React and Remotion: player cards, transitions, the score bar, and music that drops when the pitch gets loud. A default can apply to every video, and a single video can depart from it.\n\nClaude Code wrote the code. Everything else is mine: the idea, the specs, the flow, the choice of model and thinking effort, and the corrections. I wrote 17 specs with PRD Generator, a skill I built. Two more of my skills handled the card images and carried context between long sessions. The work moved in stages, and each stage waited for my approval.",
  },
  diagram: "highlights-pipeline",
  decisions: [
    {
      id: "highlights-human-names",
      title: { he: "אדם קובע מי, התוכנה עושה את השאר", en: "A person decides who, software does the rest" },
      why: {
        he: "ניסיתי לתת למחשב לזהות את הבועט. באחד המקרים הוא נתן בעיטה חופשית של היריבה לשחקן שלנו שעמד בחומה. שיוך שגוי פוגע באמון יותר מסרטון חסר, ולכן את השם נותן אדם בלחיצה אחת.",
        en: "I tried letting the computer identify the shooter. In one case it credited an opponent's free kick to our player standing in the wall. A wrong name hurts trust more than a missing clip, so a person assigns the name, with one click.",
      },
      tradeoff: {
        he: "כל משחק חדש דורש תיוג ידני. עד היום זה נע בין 22 ל-69 מהלכים למשחק.",
        en: "Every new match needs manual tagging. So far that has ranged from 22 to 69 plays per match.",
      },
    },
    {
      id: "highlights-manifest",
      title: { he: "קובץ נתונים אחד לכל משחק, והסרטונים נגזרים ממנו", en: "One data file per match, and the videos derive from it" },
      why: {
        he: "שורה אחת היא מהלך אחד, עם התפקיד של כל שחקן בו. כל סרטון זוכר ממה הוא נבנה, ולכן מרנדרים רק מה שהשתנה. ההעלאה הראשונה כללה 151 פריטים. אחרי משחק נוסף ושינויי עיצוב עלו רק 53.",
        en: "One row is one play, with each player's role in it. Every video remembers what it was built from, so only what changed is rendered. The first upload had 151 items. After another match and design changes, only 53 went up.",
      },
      tradeoff: {
        he: "צריך לתחזק חתימה לכל דבר שמשפיע על התמונה. וגם עדכון חלקי הוא לא מהיר: 53 הפריטים לקחו כמעט חמש שעות.",
        en: "Everything that affects the picture needs a signature to maintain. And a partial update isn't quick either: those 53 items took almost five hours.",
      },
    },
    {
      id: "highlights-design-lab",
      title: { he: "מעבדת עיצוב במקום רינדור מלא", en: "A design lab instead of a full render" },
      why: {
        he: "בגרסה הקודמת שינוי עיצוב דרש לבנות הכול מחדש: 84 דקות ל-93 סרטונים. במעבדה רואים כל שינוי מיד, על משחק אמיתי, ורק אחר כך מחליטים.",
        en: "In the earlier version a design change meant rebuilding everything: 84 minutes for 93 videos. In the lab every change shows immediately, on a real match, and only then comes the decision.",
      },
      tradeoff: {
        he: "פס התוצאה קיים היום פעמיים, ב-Python וב-TypeScript, ושינוי באחד לא מגיע לשני.",
        en: "The score bar now exists twice, in Python and in TypeScript, and a change in one doesn't reach the other.",
      },
    },
    {
      id: "highlights-two-buttons",
      title: { he: "שמירה והעלאה הן שתי פעולות נפרדות", en: "Save and upload are two separate actions" },
      why: {
        he: "שמירה נשארת במחשב. העלאה מציגה רשימה של מה ישתנה, דורשת אישור שבדקתי, ובודקת כל קובץ לפני ההעתקה ואחריה. הקבצים מתחלפים במקום, כך שקישור שכבר נשלח ממשיך לעבוד.",
        en: "Save stays on the computer. Upload shows a list of what will change, asks me to confirm I checked it, and verifies every file before and after the copy. Files are replaced in place, so a link already sent keeps working.",
      },
      tradeoff: {
        he: "עוד צעד ידני, ובזמן שההעלאה רצה כפתור השמירה נעול.",
        en: "One more manual step, and the save button is locked while an upload runs.",
      },
    },
    {
      id: "highlights-score",
      title: { he: "תוצאה שחייבת להסתדר עם הנתונים", en: "A score that has to match the data" },
      why: {
        he: "התוצאה הרצה מופיעה בסרטון רק אם השערים שתויגו מסתכמים לתוצאה הסופית. כשיש פער, העורך מסמן אותו והסרטון מציג שמות בלבד.",
        en: "The running score appears in a video only if the tagged goals add up to the final result. When they don't, the editor flags the gap and the video shows names only.",
      },
      tradeoff: {
        he: "שער אחד שלא מסתדר מספיק כדי להוריד את התוצאה הרצה ממשחק שלם.",
        en: "A single goal that doesn't add up is enough to drop the running score from a whole match.",
      },
    },
  ],
  whatBroke: {
    he: "הגרסה הראשונה ניסתה לעשות הכול לבד: YOLO11 מצא שחקנים, PARSeq קרא מספרי חולצה, וכל רגע ליד הכדור הפך לקליפ. בצילום רחב שחקן הוא בגובה של 74 עד 90 פיקסלים, ולכן המספר נקרא רק ב-5 עד 10 אחוז מהרגעים. 848 רגעים נשארו לתיוג ידני. וגם כשהזיהוי צדק, להיות ליד הכדור זה עוד לא היילייט.\n\nבמקום לשפר את המודל, החלפתי את השאלה: לא 'איזה שחקן ליד הכדור' אלא 'איזה מהלך נגמר בבעיטה'. באותם ארבעה משחקים נשארו 181 מהלכים, 3 עד 4 שניות לכל אחד, וכולם תויגו ביום אחד.",
    en: "The first version tried to do everything by itself: YOLO11 found players, PARSeq read shirt numbers, and every moment near the ball became a clip. In a wide shot a player is 74 to 90 pixels tall, so the number was readable in only 5 to 10 percent of moments. 848 moments were left for manual tagging. And even when the identification was right, being near the ball isn't a highlight.\n\nInstead of improving the model, I changed the question: not 'which player is near the ball' but 'which play ends in a shot'. The same four matches came down to 181 plays, 3 to 4 seconds each, all tagged in one day.",
  },
  preferDevice: "desktop",
  gallery: [
    {
      route: "editor",
      devices: ["desktop"],
      caption: { he: "העורך: תיוג של מהלך אחד, מהאירוע ועד הסרטונים שהוא נכנס אליהם", en: "The editor: tagging one play, from the event to the videos it goes into" },
      callouts: {
        desktop: [
          { n: 1, x: 7.2, y: 30.1, text: { he: "מה קרה: סוג האירוע", en: "What happened: the type of event" } },
          { n: 2, x: 40.5, y: 50.4, text: { he: "מי: שורה לכל תפקיד, ושורות לא רלוונטיות ננעלות", en: "Who: a row per role, and rows that don't apply are locked" } },
          { n: 3, x: 51.2, y: 71.7, text: { he: "לאן: תקציר, סרטון אישי או אף סרטון", en: "Where: the recap, a personal reel, or no video" } },
          { n: 4, x: 50, y: 13.6, text: { he: "כמה מהלכים יש, והאם זה הושלם", en: "How many plays there are, and whether this one is complete" } },
        ],
      },
    },
    {
      route: "play-list",
      devices: ["desktop"],
      caption: { he: "רשימת המהלכים: מה הושלם ומה עוד חסר מידע", en: "The play list: what is complete and what still needs information" },
    },
    {
      route: "design-lab",
      devices: ["desktop"],
      caption: { he: "מעבדת העיצוב: פריסת כרטיסים, צלילים ומוזיקה, על משחק אמיתי", en: "The design lab: card layout, sound and music, on a real match" },
      callouts: {
        desktop: [
          { n: 1, x: 61.2, y: 6.8, text: { he: "שינוי לכל הסרטונים או רק לזה", en: "A change for every video, or only this one" } },
          { n: 2, x: 61.2, y: 49, text: { he: "ארבע פריסות לכרטיס עם כמה שחקנים", en: "Four layouts for a card with several players" } },
          { n: 3, x: 1.4, y: 74, text: { he: "ציר הזמן: מהלכים, כרטיסים וצלילים", en: "The timeline: plays, cards and sounds" } },
          { n: 4, x: 1.4, y: 80.5, text: { he: "עוצמת המוזיקה, שיורדת כשיש רעש מהמגרש", en: "Music volume, dropping when the pitch gets loud" } },
        ],
      },
    },
    {
      route: "recap-opening",
      devices: ["desktop"],
      caption: { he: "פתיחת התקציר, על פריים מטושטש מהמהלך הראשון", en: "The recap opening, over a blurred frame of the first play" },
    },
    {
      route: "recap-scorebug",
      devices: ["desktop"],
      caption: { he: "פס תוצאה בסגנון שידור, שמתחלף כשהכדור נכנס", en: "A broadcast-style score bar that changes as the ball goes in" },
    },
    {
      route: "recap-card",
      devices: ["desktop"],
      caption: { he: "כרטיסי זהב לפני שער: גודל הכרטיס לפי התפקיד במהלך", en: "Gold cards before a goal: card size follows the role in the play" },
    },
    {
      route: "recap-lineup",
      devices: ["desktop"],
      caption: { he: "שקופית סיום לפי עמדות", en: "A closing slide, by position" },
    },
  ],
};
