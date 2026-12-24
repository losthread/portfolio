import { researchWriteups } from "@/lib/research";
import { HoverPreviewLink } from "@/components/hover-preview-link";

const categories = [
  ...new Set(researchWriteups.map(({ category }) => category)),
];

export default function Research() {
  return (
    <section className="flex flex-col gap-8 lg:pl-3">
      <h1 className="group relative inline-flex w-fit self-start px-3 py-1 sm:py-0.5 -rotate-1 font-caveat text-[32px] leading-[1.1] font-semibold tracking-wide transition-transform duration-300 ease-in-out hover:translate-x-1 hover:translate-y-1 dark:hover:translate-x-0 dark:hover:translate-y-0 dark:text-white lg:px-4 lg:py-1.5 lg:text-[42px]">
        <span className="pointer-events-none absolute inset-0 -z-10 -rotate-3 rounded-lg border border-border bg-background shadow-[3px_3px_0_#d8cfbb] transition-shadow duration-300 ease-in-out group-hover:shadow-none dark:bg-card dark:shadow-[3px_3px_0_rgba(0,0,0,0.35)] lg:shadow-[5px_5px_0_#d8cfbb] lg:dark:shadow-[4px_4px_0_rgba(0,0,0,0.35)] dark:group-hover:shadow-none" />
        <span className="relative z-10">Research</span>
      </h1>

      <div>
        <p className="font-jetbrains-mono text-left text-sm font-normal opacity-75 dark:text-white dark:opacity-100 sm:text-[15px] lg:text-base">
          Security Research writeups.
        </p>
      </div>

      <div className="grid gap-8">
        {categories.map((category) => (
          <section key={category} className="flex flex-col gap-1 sm:gap-3">
            <h2 className="font-caveat text-2xl font-semibold tracking-wide sm:text-3xl lg:text-3xl">
              {category}
            </h2>
            <ul className="links-list flex flex-col gap-0 font-sans text-[15px] leading-relaxed text-black/75 dark:text-white/75 lg:text-base">
              {researchWriteups
                .filter((writeup) => writeup.category === category)
                .map((writeup) => (
                  <li key={writeup.slug} className="page-reveal-link">
                    <HoverPreviewLink
                      href={`/research/${writeup.slug}`}
                      title={writeup.title}
                      className="flex w-full items-center justify-between gap-4 py-1 text-black/75 transition-colors duration-300 ease-in-out dark:text-white/75"
                      wrapClassName="block w-full"
                    >
                      <span className="underline decoration-[0.5px] decoration-black/30 underline-offset-4 dark:decoration-white/30">
                        {writeup.title}
                      </span>
                      <time
                        dateTime={writeup.dateTime}
                        className="hidden shrink-0 text-right text-[15px] text-black/45 sm:block dark:text-white/45 lg:text-base"
                      >
                        {writeup.date}
                      </time>
                    </HoverPreviewLink>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
