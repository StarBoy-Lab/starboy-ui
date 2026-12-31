export type UpdateEntry = {
  date: string;
  title?: string;
  items: string[];
};

export const updates: UpdateEntry[] = [
  {
    date: "2026-12-20",
    title: "Sample release",
    items: [
      "Added a sample project page and a sample update log.",
      "Enabled the date-based holiday decorations.",
    ],
  },
  {
    date: "2026-12-01",
    title: "First sample entry",
    items: ["Started this sample site from the shared interface components."],
  },
];

export function updateEntryKey(entry: UpdateEntry) {
  return `${entry.date}:${entry.title ?? entry.items[0] ?? ""}`;
}
