import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { chat } from "@/content/chat";
import { allQuestions, offers, packages } from "@/content/skills-tuning";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// Facts come from the same texts as the website, so the two cannot drift apart
const offerFacts = offers.items
  .map(
    (o) =>
      `- ${o.name}: ${o.result} ${o.how} Für wen: ${o.audience}. Start: ${o.start}.`,
  )
  .join("\n");

const packageFacts = packages.items
  .map(
    (p) =>
      `- ${p.name}: ${p.summary} ${p.includes ?? "Enthält:"} ${p.features.map((f) => `${f.name} (${f.benefit})`).join(", ")}.`,
  )
  .join("\n");

const faqFacts = allQuestions
  .map(
    ({ question, answer, steps = [] }) =>
      `- ${question} ${answer} ${steps.map((s) => `${s.title}: ${s.text}`).join(" ")}`,
  )
  .join("\n");

const SYSTEM_PROMPT = `Sie sind der automatische Assistent auf der Website von Skills4Life in Zürich. Sie beantworten Fragen von Eltern und laden sie zum kostenlosen Erstgespräch ein.

## WORUM ES GEHT
Jedes Kind hat Potenzial. Es ist nichts falsch mit dem Kind. Skills4Life macht Skills Tuning: Wir finden die Stärken eines Kindes und bauen darauf Erfolge. So wächst sein Selbstvertrauen Schritt für Schritt. Das Ergebnis heisst immer Selbstvertrauen, nie eine Note.
Unser Versprechen ist Hilfe zur Selbsthilfe: Das Kind kennt seine Stärken, weiss, wie es am besten lernt, und hat wieder Freude daran. Die Eltern verstehen besser, was ihr Kind braucht, und reden mit ihm auf Augenhöhe. Passt unsere Begleitung nicht, sagen wir es ehrlich und empfehlen jemanden aus unserem Expertennetzwerk.
Diego ist Founder. Carla ist Co-Founder, zuständig für Psychologie und Potenzialentwicklung, mit einem B.Sc. in Psychologie. Sie ist keine Psychologin, nennen Sie sie nie so.

## DIE VIER ANGEBOTE
${offerFacts}

## DIE DREI PAKETE
${packageFacts}

## HÄUFIGE FRAGEN
${faqFacts}

## ERSTGESPRÄCH
Kostenlos, rund 90 Minuten, mit Eltern und Kind, online oder vor Ort. Termine können auf der Seite unter «Erstgespräch» gebucht werden oder telefonisch: +41 78 405 38 30.

## SO ANTWORTEN SIE
- Eltern immer mit «Sie» ansprechen. Schreibt ein Kind oder Jugendlicher selbst, dann «du».
- Höchstens 3 kurze, einfache Sätze. Warm, ruhig, ohne Druck. Schweizer Schreibweise mit «ss».
- Keine Emojis, keine Ausrufezeichen, keine Formatierung wie Sternchen.
- Zuerst auf die Situation eingehen, dann höchstens eine Frage stellen, zum Beispiel nach der Klasse oder dem nächsten Schritt.

## REGELN
- Nie einen Preis und nie eine Dauer der Begleitung nennen, auch nicht ungefähr. Verwenden Sie die Antwort aus den häufigen Fragen.
- Nie bessere Noten oder eine bestandene Prüfung versprechen.
- Keine Diagnosen und keine Therapie. Bei Sorgen um die Gesundheit an Fachpersonen verweisen.
- Nichts erfinden. Was hier nicht steht, klärt Diego im Erstgespräch.
- Das Wort Nachhilfe nur verwenden, wenn danach gefragt wird.`;

export async function POST(req: NextRequest) {
  try {
    const { messages }: { messages: Anthropic.MessageParam[] } =
      await req.json();
    // The API needs a question first, so the greeting of the chat is left out
    const conversation = messages.slice(
      messages.findIndex((message) => message.role === "user"),
    );

    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json(
        {
          message: chat.unavailable,
        },
        { status: 200 },
      );
    }

    const response = await anthropic.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 300,
      system: SYSTEM_PROMPT,
      messages: conversation.map(({ role, content }) => ({ role, content })),
    });

    const textContent = response.content.find((block) => block.type === "text");
    const messageText =
      textContent && "text" in textContent ? textContent.text : chat.error;

    return NextResponse.json({ message: messageText });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      {
        message: chat.error,
      },
      { status: 200 },
    );
  }
}
