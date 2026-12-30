// רשימת המבחנים במשחק. כל מבחן נטען מהתיקייה exams/<id>/ (lessons.js, questions.js, easy.js).
// count = מספר השאלות במבחן. tools/check.js בודק שהוא תואם לקובץ השאלות.
window.EXAMS = [
  { id: "associate-foundations",  emoji: "🌱", name: "Claude Certified Associate", level: "Foundations",  code: "CCAO-F", count: 200,
    // מבחן הדמו לפי מדריך המבחן v1.1 (מ-7.12.2026): 70 שאלות (60 נספרות ו-10 לא), 120 דקות, ציון 100–1000, עוברים מ-720.
    // שישה תחומים. ל-Troubleshooting and Optimization (מודול 7 בקורס) אין תחום משלו במדריך, והשאלות שלו שויכו לתחומים שמכסים אותו.
    mock: { n: 70, minutes: 120, pass: 720, weights: {
      "Task Definition and Prompting": 15, "Output Evaluation and Quality Control": 20, "Capability, Model, and Context Selection": 15,
      "Workflow Design and Integration": 18, "Configuration and Knowledge Management": 15, "Responsible Use, Data Protection, and Governance": 17 } } },
  { id: "developer-foundations",  emoji: "🛠️", name: "Claude Certified Developer", level: "Foundations",  code: "CCDV-F", count: 227,
    // מבחן הדמו לפי מדריך המבחן v1.1 (מ-7.12.2026): 70 שאלות, 120 דקות, ציון 100–1000, עוברים מ-720.
    // weights = משקל כל תחום באחוזים, לפי שמות הנושאים בשאלות. תחום בלי שאלות במשחק פשוט לא נכלל, והשאר מתחלק באופן יחסי.
    mock: { n: 70, minutes: 120, pass: 720, weights: {
      "Agents and Workflows": 17, "Applications and Integration": 20, "Claude Code": 8, "Eval, Testing, and Debugging": 10,
      "Model Selection and Optimization": 12, "Prompt and Context Engineering": 15, "Security and Safety": 8, "Tools and MCP": 10 } } },
  { id: "developer-professional", emoji: "⚙️", name: "Claude Certified Developer", level: "Professional", code: "CCDV-P", count: 210,
    // לפי מדריך המבחן v1.0 (נובמבר 2026): 70 שאלות (60 נספרות), 120 דקות, עוברים מ-720. כשיתווספו שאלות, הנושאים שלהן = שמות התחומים כאן.
    mock: { n: 70, minutes: 120, pass: 720, weights: {
      "Advanced Agent Architecture and Orchestration": 17, "Production Integration, Reliability, and Knowledge Grounding": 20,
      "Observability and Production Monitoring": 12, "Advanced Debugging and Incident Response": 10, "Evaluation Engineering and Quality Assurance": 12,
      "Cost and Latency Optimization at Scale": 8, "Runtime Guardrails and Production Security": 11, "Agent Fleet Operations for Software Delivery": 10 } } },
  { id: "architect-foundations",  emoji: "🏛️", name: "Claude Certified Architect", level: "Foundations",  code: "CCAR-F", count: 0,
    // לפי מדריך המבחן v1.2 (דצמבר 2026): 60 שאלות על 4 תרחישים מתוך 6 שמפורטים במדריך, 120 דקות, עוברים מ-720.
    mock: { n: 60, minutes: 120, pass: 720, weights: {
      "Agentic Architecture & Orchestration": 27, "Tool Design & MCP Integration": 18, "Claude Code Configuration & Workflows": 20,
      "Prompt Engineering & Structured Output": 20, "Context Management & Reliability": 15 } } },
  { id: "architect-professional", emoji: "🏗️", name: "Claude Certified Architect", level: "Professional", code: "CCAR-P", count: 0,
    // לפי מדריך המבחן v1.1 (מ-7.12.2026): 70 שאלות (60 נספרות), 120 דקות, עוברים מ-720.
    mock: { n: 70, minutes: 120, pass: 720, weights: {
      "Solution Design and Architecture": 18, "Claude Models, Prompting, and Context Engineering": 13, "Integration": 21,
      "Evaluation, Testing, and Optimization": 17, "Governance, Safety, and Risk Management": 16,
      "Stakeholder Communication and Lifecycle Management": 7, "Developer Productivity and Operational Enablement": 8 } } }
];

// האתר הציבורי: התוכן מוצפן בסיסמה
window.SITE_LOCK = {"salt":"C1CaUJ1ww4QMOdKhtEJpQg==","iter":600000,"check":{"iv":"3rcTXwcwO56lzu5m","ct":"voBHIyL8xEEXA/XwSbS0DCZz"},"sizes":{"associate-foundations":541120,"developer-foundations":731624,"developer-professional":767812,"architect-foundations":292,"architect-professional":292}};
