export type Project = {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  year: string;
  role: string;
  body: string[];
  links?: { label: string; href: string }[];
  image?: { src: string; alt: string; caption?: string; width: number; height: number };
};

export const projects: Project[] = [
  {
    slug: "sample-dashboard",
    title: "Sample Dashboard",
    summary: "A placeholder project used to demonstrate the project listing and detail templates.",
    tags: ["Sample", "Interface"],
    year: "2026",
    role: "Sample project",
    body: [
      "This entry is sample content. Replace it with your own project description.",
      "The detail page shows the year, role, tags, and body text from the project data file.",
    ],
    links: [{ label: "Example link", href: "https://example.com" }],
  },
  {
    slug: "sample-notes",
    title: "Sample Notes",
    summary: "A second placeholder project so the listing has more than one card.",
    tags: ["Sample", "Writing"],
    year: "2026",
    role: "Sample project",
    body: ["This is sample text for a second project. It does not describe a real project."],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
