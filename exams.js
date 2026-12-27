// רשימת המבחנים במשחק. כל מבחן נטען מהתיקייה exams/<id>/ (lessons.js, questions.js, easy.js).
// count = מספר השאלות במבחן. tools/check.js בודק שהוא תואם לקובץ השאלות.
window.EXAMS = [
  { id: "associate-foundations",  emoji: "🌱", name: "Claude Certified Associate", level: "Foundations",  count: 0 },
  { id: "developer-foundations",  emoji: "🛠️", name: "Claude Certified Developer", level: "Foundations",  code: "CCDV-F", count: 153 },
  { id: "developer-professional", emoji: "⚙️", name: "Claude Certified Developer", level: "Professional", count: 0 },
  { id: "architect-foundations",  emoji: "🏛️", name: "Claude Certified Architect", level: "Foundations",  count: 0 },
  { id: "architect-professional", emoji: "🏗️", name: "Claude Certified Architect", level: "Professional", count: 0 }
];

// האתר הציבורי: התוכן מוצפן בסיסמה
window.SITE_LOCK = {"salt":"C1CaUJ1ww4QMOdKhtEJpQg==","iter":600000,"check":{"iv":"3rcTXwcwO56lzu5m","ct":"voBHIyL8xEEXA/XwSbS0DCZz"}};
