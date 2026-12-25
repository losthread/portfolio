export default function Resume() {
  return (
    <section className="flex flex-col gap-6 lg:pl-3">
      <h1 className="group relative inline-flex w-fit self-start -rotate-1 px-3 py-1 font-caveat text-[32px] leading-[1.1] font-semibold tracking-wide transition-transform duration-300 ease-in-out hover:translate-x-1 hover:translate-y-1 dark:hover:translate-x-0 dark:hover:translate-y-0 lg:px-4 lg:py-1.5 lg:text-[42px]">
        <span className="pointer-events-none absolute inset-0 -z-10 -rotate-3 rounded-lg border border-border bg-background shadow-[3px_3px_0_#d8cfbb] transition-shadow duration-300 ease-in-out group-hover:shadow-none dark:bg-card dark:shadow-[3px_3px_0_rgba(0,0,0,0.35)] lg:shadow-[5px_5px_0_#d8cfbb] lg:dark:shadow-[4px_4px_0_rgba(0,0,0,0.35)] dark:group-hover:shadow-none" />
        <span className="relative z-10">Resume</span>
      </h1>
      <p className="font-sans text-[15px] leading-normal text-black/70 dark:text-white/70 lg:text-base">
        This page will be added soon.
      </p>
    </section>
  );
}
