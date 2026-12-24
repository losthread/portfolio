import { HoverPreviewLink } from "@/components/hover-preview-link";

type LinkSection = {
  title: string;
  links: { title: string; url: string; sourceName?: string }[];
};

const linkSections: LinkSection[] = [
  {
    title: "Artificial Intelligence",
    links: [
      {
        title: "New to LLMs? start here",
        url: "https://towardsdatascience.com/new-to-llms-start-here/?utm_source=roadmap&utm_medium=Referral&utm_campaign=TDS+roadmap+integration",
      },
      {
        title: "Frontier model training technologies",
        url: "https://djdumpling.github.io/2026/01/31/frontier_training.html",
      },
      {
        title: "Decision models vs LLMs",
        url: "https://neubird.ai/blog/decision-models-vs-llms",
      },
      {
        title: "Formal verification",
        url: "https://www.anthropic.com/research/formal-verification",
      },
      {
        title: "Attention Is All You Need",
        url: "https://arxiv.org/pdf/1706.03762",
      },
    ],
  },
  {
    title: "Cybersecurity",
    links: [
      {
        title: "Red teaming tradecraft",
        url: "https://yggdrasil-zoro.vercel.app/",
      },
    ],
  },
  {
    title: "Software Engineering",
    links: [
      {
        title: "The modern software developer",
        url: "https://themodernsoftware.dev/"
      },
      {
        title: "Backend Engineering from first principles",
        url: "https://www.youtube.com/watch?v=0Rwb4Xmlcwc&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1",
        sourceName: "Sriniously",
      },
    ],
  },
  {
    title: "Miscellaneous",
    links: [
      {
        title: "A guide to chess engines",
        url: "https://chessprogramming.org/"
      },
    ],
  },
] as const;

export default function Links() {
  return (
    <section className="flex flex-col gap-8 lg:pl-3">
      <h1 className="group relative inline-flex w-fit self-start px-3 py-1 sm:py-0.5 lg:px-4 lg:py-1.5 -rotate-1 font-caveat text-[32px] leading-[1.1] lg:text-[42px] font-semibold tracking-wide transition-transform duration-300 ease-in-out hover:translate-x-1 hover:translate-y-1 dark:hover:translate-x-0 dark:hover:translate-y-0 dark:text-white">
        <span className="pointer-events-none absolute inset-0 -z-10 -rotate-3 rounded-lg border border-border bg-background shadow-[3px_3px_0_#d8cfbb] transition-shadow duration-300 ease-in-out group-hover:shadow-none dark:bg-card dark:shadow-[3px_3px_0_rgba(0,0,0,0.35)] lg:shadow-[5px_5px_0_#d8cfbb] lg:dark:shadow-[4px_4px_0_rgba(0,0,0,0.35)] dark:group-hover:shadow-none" />
        <span className="relative z-10">Links</span>
      </h1>

      <div>
        <p className="font-jetbrains-mono text-left text-sm opacity-75 font-normal text-black dark:text-white dark:opacity-100 sm:text-[15px] lg:text-base">A curated knowledge base of techinal writeups, blogs, articles and other intriguing stuff that I found in some corner of the Internet.</p>
      </div>

      <div className="grid gap-8">
        {linkSections.map((section) => (
          <section key={section.title} className="flex flex-col gap-1 sm:gap-3">
            <h2 className="font-caveat text-2xl sm:text-3xl font-semibold tracking-wide lg:text-3xl">
              {section.title}
            </h2>
            {section.links.length > 0 ? (
              <ul className="links-list flex flex-col gap-0 font-sans text-[15px] leading-relaxed text-black/75 dark:text-white/75 lg:text-base">
                {section.links.map((link) => (
                  <li key={link.url} className="page-reveal-link">
                    <HoverPreviewLink
                      href={link.url}
                      title={link.title}
                      className="flex w-full items-center justify-between gap-4 py-1 text-black/75 transition-colors duration-300 ease-in-out dark:text-white/75"
                      wrapClassName="block w-full"
                    >
                      <span className="underline decoration-[0.5px] decoration-black/30 underline-offset-4 dark:decoration-white/30">{link.title}</span>
                      <span className="hidden shrink-0 text-right text-[15px] text-black/45 sm:block dark:text-white/45 lg:text-base">
                        {new URL(link.url).hostname.replace(/^www\./, "")}
                        {link.sourceName && ` · ${link.sourceName}`}
                      </span>
                    </HoverPreviewLink>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="font-sans text-[15px] text-black/45 dark:text-white/45 lg:text-base">
                Nothing here yet.
              </p>
            )}
          </section>
        ))}
      </div>
    </section>
  );
}