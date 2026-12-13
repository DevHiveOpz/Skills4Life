// Texts for the assessment form. Parents are addressed with «Sie»,
// children and teenagers who fill it in themselves with «du».

type Option = { id: string; label: string };

export const subjectOptions: Option[] = [
  { id: "math", label: "Mathematik" },
  { id: "german", label: "Deutsch" },
  { id: "french", label: "Französisch" },
  { id: "english", label: "Englisch" },
  { id: "science", label: "Naturwissenschaften" },
  { id: "other", label: "Andere Fächer" },
];

export const homeworkHelpOptions: Option[] = [
  { id: "rarely", label: "Selten oder nie" },
  { id: "sometimes", label: "Manchmal" },
  { id: "often", label: "Fast täglich" },
];

export const enjoysLearningOptions: Option[] = [
  { id: "yes", label: "Ja, meistens" },
  { id: "depends", label: "Kommt aufs Fach an" },
  { id: "no", label: "Eher nicht" },
];

export const confidenceOptions: Option[] = [
  { id: "confident", label: "Selbstbewusst" },
  { id: "okay", label: "Geht so" },
  { id: "insecure", label: "Unsicher" },
];

export const teacherConcernsOptions: Option[] = [
  { id: "no", label: "Nein, alles gut" },
  { id: "sometimes", label: "Ab und zu" },
  { id: "yes", label: "Ja, öfters" },
];

const parent = {
  gradeOptions: [
    { id: "yes", label: "Ja, ist zufrieden" },
    { id: "sometimes", label: "Mal so, mal so" },
    { id: "no", label: "Nein, eher frustriert" },
  ] as Option[],
  struggleOptions: [
    { id: "evening-stress", label: "Stress am Abend wegen Lernen" },
    { id: "relationship", label: "Die Beziehung leidet" },
    { id: "alone", label: "Ich fühle mich allein damit" },
    { id: "motivation", label: "Mein Kind hat keine Motivation" },
    { id: "fear", label: "Ich mache mir Sorgen um die Zukunft" },
    { id: "teacher-role", label: "Ich will nicht Lehrer sein" },
  ] as Option[],
  subjects: "In welchen Fächern ist es gerade schwierig?",
  selectAll: "Wählen Sie alles aus, was zutrifft",
  grades: "Ist Ihr Kind zufrieden mit seinen Noten?",
  homework: "Wie oft braucht Ihr Kind Hilfe beim Lernen?",
  learning: "Lernt Ihr Kind gerne neue Themen?",
  confidence: "Wie selbstbewusst ist Ihr Kind in der Schule?",
  teachers: "Haben Lehrpersonen Bedenken geäussert?",
  struggles: "Was belastet Sie am meisten?",
  strugglesHint: "Antworten Sie ganz offen. Hier urteilt niemand.",
  contact: "Fast geschafft. Wie erreichen wir Sie?",
  contactHint: "So können wir uns bei Ihnen melden",
  name: "Ihr Name *",
  namePlaceholder: "z. B. Sandra Muster",
  privacy: "Wir behandeln Ihre Daten vertraulich.",
  message: "Möchten Sie uns noch etwas mitteilen?",
  messageHint: "Freiwillig. Es hilft uns, Sie besser zu verstehen.",
  messagePlaceholder:
    "Was haben Sie schon versucht? Was wünschen Sie sich für Ihr Kind?",
  submit: "Meine Einschätzung",
  resultTitle: "Unsere Einschätzung für Sie",
};

const child: typeof parent = {
  gradeOptions: [
    { id: "yes", label: "Ja, bin zufrieden" },
    { id: "sometimes", label: "Mal so, mal so" },
    { id: "no", label: "Nein, eher frustriert" },
  ],
  struggleOptions: [
    { id: "dont-understand", label: "Ich verstehe den Stoff nicht" },
    { id: "no-motivation", label: "Ich habe keine Lust zu lernen" },
    { id: "overwhelmed", label: "Es ist alles zu viel" },
    { id: "parents-angry", label: "Meine Eltern sind oft genervt" },
    { id: "fear-tests", label: "Ich habe Angst vor Prüfungen" },
    { id: "no-time", label: "Ich habe keine Zeit für Hobbys" },
  ],
  subjects: "In welchen Fächern ist es gerade schwierig?",
  selectAll: "Wähle alles aus, was zutrifft",
  grades: "Bist du zufrieden mit deinen Noten?",
  homework: "Wie oft brauchst du Hilfe beim Lernen?",
  learning: "Lernst du gerne neue Themen?",
  confidence: "Wie selbstbewusst fühlst du dich in der Schule?",
  teachers: "Haben deine Lehrpersonen Bedenken geäussert?",
  struggles: "Was nervt dich am meisten?",
  strugglesHint: "Antworte ganz offen. Hier urteilt niemand.",
  contact: "Fast geschafft. Wie erreichen wir dich?",
  contactHint: "So können wir uns bei dir melden",
  name: "Dein Name *",
  namePlaceholder: "z. B. Tim",
  privacy: "Wir behandeln deine Daten vertraulich.",
  message: "Möchtest du uns noch etwas sagen?",
  messageHint: "Freiwillig. Es hilft uns, dich besser zu verstehen.",
  messagePlaceholder:
    "Wie geht es dir gerade mit der Schule? Was wünschst du dir?",
  submit: "Meine Einschätzung",
  resultTitle: "Unsere Nachricht an dich",
};

export const assessmentTexts = {
  overline: "Kostenlose Einschätzung",
  headline: "Wo steht Ihr Kind gerade?",
  introTitle: "Schauen wir gemeinsam hin",
  intro:
    "In wenigen Minuten verstehen wir Ihre Situation besser. Danach erhalten Sie eine erste, ehrliche Einschätzung.",
  start: "Jetzt starten",
  who: "Wer füllt die Fragen aus?",
  whoHint: "Damit wir Sie richtig ansprechen",
  parentLabel: "Elternteil",
  parentHint: "Ich mache mir Gedanken um mein Kind",
  childLabel: "Schüler/in",
  childHint: "Ich bin selbst in der Schule oder Lehre",
  emailPlaceholder: "name@beispiel.ch",
  submitError:
    "Das hat leider nicht geklappt. Bitte versuchen Sie es nochmals oder rufen Sie uns an: 078 405 38 30.",
  book: "Kostenloses Erstgespräch buchen",
  restart: "Neu starten",
  parent,
  child,
};

// Building blocks of the assessment shown at the end. No promises about marks
// or exams, no pressure, nothing that sounds like repair.
export const parentResult = {
  opening:
    "Danke für Ihre offenen Antworten. Das Wichtigste zuerst: Es ist nichts falsch mit Ihrem Kind.",
  insecure:
    "Ihr Kind ist in der Schule unsicher. Oft wurde ihm zu lange gesagt, was es nicht kann. Genau da beginnen wir: bei dem, was es schon gut kann.",
  often:
    "Sie helfen fast täglich. Das kostet Kraft. Mit jedem Erfolg traut sich Ihr Kind mehr selbst zu, und Sie können Schritt für Schritt loslassen.",
  conflict:
    "Wenn jeder Abend im Streit ums Lernen endet, leidet die ganze Familie. Sie sollen wieder einfach Mama oder Papa sein dürfen.",
  alone:
    "Sie müssen das nicht allein tragen. Vielen Eltern geht es genauso, auch wenn kaum jemand darüber spricht.",
  teacherRole:
    "Sie möchten Eltern sein und nicht Lehrperson. Das verstehen wir gut. Diese Aufgabe nehmen wir Ihnen ab.",
  motivation:
    "Was von aussen wie fehlende Motivation aussieht, ist oft fehlendes Zutrauen. Wer erlebt, dass ihm etwas gelingt, bleibt eher dran.",
  fear: "Sie machen sich Sorgen um die Zukunft Ihres Kindes. Ein klarer nächster Schritt hilft oft mehr als ein grosser Plan.",
  subjects: (list: string) =>
    `Sie haben ${list} genannt. Das ist der Anlass. Mit Skills Tuning beginnen wir trotzdem bei den Stärken Ihres Kindes und bauen darauf auf.`,
  closing:
    "Im kostenlosen Erstgespräch schauen wir mit Ihnen und Ihrem Kind, wo es steht. Danach sagen wir Ihnen ehrlich, ob wir passen.",
};

export const childResult = {
  opening:
    "Danke, dass du so offen geantwortet hast. Das Wichtigste zuerst: Mit dir ist nichts falsch.",
  grades:
    "Deine Noten frustrieren dich gerade. Noten zeigen nicht, wie viel in dir steckt.",
  insecure:
    "Du fühlst dich in der Schule unsicher. Damit bist du nicht allein. Wir schauen zuerst, was du schon gut kannst.",
  understanding:
    "Manchmal braucht es einfach jemanden, der es anders erklärt. Das hat nichts damit zu tun, wie klug du bist.",
  motivation:
    "Keine Lust zu lernen? Das verstehen wir. Es wird leichter, wenn du merkst, dass dir etwas gelingt.",
  overwhelmed:
    "Wenn alles zu viel ist, hilft ein kleiner erster Schritt. Und jemand, der ihn mit dir geht.",
  parents:
    "Wenn es ums Lernen geht, ist die Stimmung zuhause schnell angespannt. Das ist für alle schwierig. Darüber kann man reden.",
  time: "Deine Hobbys sind wichtig. Dort steckst du viel Energie hinein, und oft zeigen sich genau dort deine Stärken.",
  exams: "Angst vor Prüfungen haben viele. Man kann üben, mit ihr umzugehen.",
  closing:
    "Zeig das am besten deinen Eltern. Dann könnt ihr euch zusammen bei uns melden. Ganz ohne Druck.",
};
