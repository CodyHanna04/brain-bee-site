export function downloadICS({
  title,
  description,
  location,
  startISO, // e.g. "2026-03-08T12:00:00-05:00"
  endISO,   // e.g. "2026-03-08T16:00:00-05:00"
  filename = "brain-bee-event.ics",
}) {
  // Convert ISO to ICS UTC format: YYYYMMDDTHHMMSSZ
  const toUTC = (iso) => new Date(iso).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Stevenson Psychology Club//Brain Bee//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${crypto?.randomUUID?.() || `brainbee-${Date.now()}`}`,
    `DTSTAMP:${toUTC(new Date().toISOString())}`,
    `DTSTART:${toUTC(startISO)}`,
    `DTEND:${toUTC(endISO)}`,
    `SUMMARY:${escapeICS(title)}`,
    `DESCRIPTION:${escapeICS(description)}`,
    `LOCATION:${escapeICS(location)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function escapeICS(str = "") {
  return String(str)
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}