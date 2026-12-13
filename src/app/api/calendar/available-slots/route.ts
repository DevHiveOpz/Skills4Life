import { google } from "googleapis";
import { NextRequest, NextResponse } from "next/server";
import { slotsOfDay, type Slot } from "@/lib/appointment-slots";
import { formatZurichTime, isDay, zurichTime } from "@/lib/zurich-time";

const SCOPES = ["https://www.googleapis.com/auth/calendar"];

function getAuth() {
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;

  if (!privateKey || !clientEmail) {
    throw new Error("Missing Google Calendar credentials");
  }

  return new google.auth.JWT({
    email: clientEmail,
    key: privateKey,
    scopes: SCOPES,
  });
}

function isSlotAvailable(
  slot: Slot,
  busyPeriods: { start: string; end: string }[],
): boolean {
  for (const busy of busyPeriods) {
    const busyStart = new Date(busy.start);
    const busyEnd = new Date(busy.end);

    // Check if slot overlaps with busy period
    if (slot.start < busyEnd && slot.end > busyStart) {
      return false;
    }
  }
  return true;
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const day = searchParams.get("date");

    if (!day || !isDay(day)) {
      return NextResponse.json(
        { error: "Date parameter is required (YYYY-MM-DD)" },
        { status: 400 },
      );
    }

    const now = new Date();
    const timeMin = zurichTime(day, 0);
    const timeMax = zurichTime(day, 24 * 60);

    // Don't allow booking in the past
    if (timeMax <= now) {
      return NextResponse.json({ slots: [] });
    }

    const auth = getAuth();
    const calendar = google.calendar({ version: "v3", auth });

    const calendarId = process.env.GOOGLE_CALENDAR_ID || "primary";

    // Fetch busy periods from Google Calendar
    const freeBusyResponse = await calendar.freebusy.query({
      requestBody: {
        timeMin: timeMin.toISOString(),
        timeMax: timeMax.toISOString(),
        items: [{ id: calendarId }],
      },
    });

    const busyPeriods =
      freeBusyResponse.data.calendars?.[calendarId]?.busy || [];

    // Generate all possible slots for the day
    const allSlots = slotsOfDay(day);

    // Filter out busy slots and past slots
    const availableSlots = allSlots.filter((slot) => {
      // Skip slots in the past
      if (slot.start <= now) {
        return false;
      }

      return isSlotAvailable(
        slot,
        busyPeriods as { start: string; end: string }[],
      );
    });

    // Format slots for response
    const formattedSlots = availableSlots.map((slot) => ({
      start: slot.start.toISOString(),
      end: slot.end.toISOString(),
      time: formatZurichTime(slot.start),
    }));

    return NextResponse.json({ slots: formattedSlots });
  } catch (error) {
    console.error("Calendar API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch available slots" },
      { status: 500 },
    );
  }
}
