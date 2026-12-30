export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  dateTime: string;
  markdownFile: string;
};

const blogPosts: BlogPost[] = [
  {
    slug: "Emulating-retro-hardware",
    title: "Emulating Retro Hardware",
    date: "30 December 2026",
    dateTime: "2026-12-30",
    markdownFile: "emulating-retro-hardware.md",
  },
  {
    slug: "Building-a-shell",
    title: "Building A Shell",
    date: "23 September 2026",
    dateTime: "2026-09-23",
    markdownFile: "building-a-shell.md",
  },
];

export function getBlogPosts(): BlogPost[] {
  return blogPosts;
}
