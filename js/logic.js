export const esc = s =>
  String(s).replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));

// "HH:MM" strings sort correctly as plain text
export const byTime = (a, b) => a.time.localeCompare(b.time);

// Merge scenes and cast calls into one list, sorted by time
export function buildTimeline({ scenes, cast }) {
  return [
    ...scenes.map(x => ({ time: x.time, type: "scene", title: "Scene " + x.num, detail: x.desc })),
    ...cast.map(x => ({ time: x.time, type: "cast", title: x.name, detail: "as " + x.character })),
  ].sort(byTime);
}

export function fmtDate(d) {
  if (!d) return "Date not set";
  const dt = new Date(d + "T00:00:00");
  return dt.toLocaleDateString(undefined, {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  });
}

export function shareText(day, items) {
  return `Call sheet – ${fmtDate(day.date)}\n${day.location}\nGeneral call ${day.call}\n\n` +
    items.map(i => `${i.time}  ${i.title} – ${i.detail}`).join("\n");
}
