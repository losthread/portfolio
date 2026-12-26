import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail } from "lucide-react";
import ContributionHeatmapSection from "@/components/contribution-heatmap";

const profileLinks = [
  { label: "Resume", href: "/resume" },
  { label: "Mail", href: "mailto:Parthnaik.office@gmail.com" },
  { label: "GitHub", href: "https://github.com/losthread" },
  { label: "X", href: "https://x.com/losthr3ad" },
];

const subheadingWords = "Developer & Security Researcher".split(" ");

const profileLinkClass =
  "page-reveal-link inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-medium transition-[transform,background-color,opacity] duration-150 ease-out active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export default function Home() {
  return (
    <section className="flex flex-col gap-4 lg:gap-6 lg:pl-3">
      <div className="flex items-center gap-4">
        <Image
          src="/pfp.png"
          alt="Parth Naik"
          width={96}
          height={96}
          priority
          className="page-reveal-image size-[60px] shrink-0 rounded-full object-cover md:size-[68px] lg:size-[76px]"
        />
        <div className="flex min-w-0 flex-col gap-1.5">
          <h1 className="font-caveat text-left text-[32px] leading-none md:text-[38px] lg:text-[50px] text-black dark:text-white">
            <span className="sr-only">Parth Naik</span>
            <span aria-hidden="true">
              {Array.from("Parth Naik").map((character, index) => (
                <span
                  key={index}
                  className="home-name-character inline-block"
                  style={{ animationDelay: `${index * 40}ms` }}
                >
                  {character === " " ? "\u00A0" : character}
                </span>
              ))}
            </span>
          </h1>
          <h2 className="home-subheading font-jetbrains-mono text-left text-xs leading-[1.3] md:text-sm lg:text-base opacity-75 font-medium text-black dark:text-white dark:opacity-100">
            {subheadingWords.map((word, wordIndex) => {
              const characterOffset = subheadingWords
                .slice(0, wordIndex)
                .reduce((total, previousWord) => total + previousWord.length + 1, 0);

              return (
                <Fragment key={word}>
                  <span className="inline-block whitespace-nowrap">
                    {Array.from(word).map((character, characterIndex) => (
                      <span
                        key={characterIndex}
                        className="home-subheading-character inline-block"
                        style={{
                          animationDelay: `${(characterOffset + characterIndex) * 12}ms`,
                        }}
                      >
                        {character}
                      </span>
                    ))}
                  </span>
                  {wordIndex < subheadingWords.length - 1 ? " " : null}
                </Fragment>
              );
            })}
          </h2>
        </div>
      </div>

      <div className="mt-2 flex flex-col gap-3 font-sans text-[15px] leading-normal opacity-100 text-black/70 dark:text-white/70 sm:mt-0 lg:gap-4 lg:text-base">
        <p>
          I&apos;m Parth Naik, a 17-year-old <Link href="/projects" className="text-black underline decoration-black/50 decoration-1 underline-offset-4 dark:text-white dark:decoration-white/30">developer</Link> and <Link href="/research" className="text-black underline decoration-black/50 decoration-1 underline-offset-4 dark:text-white dark:decoration-white/30">cybersecurity researcher</Link> with a knack for open source software.
          I enjoy recreational programming - bonus if my work ends up being useful.
          Outside of building things, I spend a fair bit of time breaking them.
        </p>

        <p>
          I mainly work with <span className="text-black dark:text-white">Python, C++, Go, and Typescript</span>.
          Juggling between Web Apps, low level systems, scripting, infrastructure, reverse engineering and pentesting.
          Currently working on a Self hosted PaaS and a harness for black box penetration testing.
          Most of my work is public on <a className="underline decoration-black/50 decoration-1 underline-offset-4 text-black dark:text-white dark:decoration-white/30" href="https://github.com/losthread" target="_blank" rel="noreferrer">GitHub</a>.
        </p>

        <p>
          Apart from tech - I enjoy playing football, chess, watching anime and listening to music.
          My worldview leans heavily on philosophical pessimism and absurdism, and I think human limitations are too annoying.
        </p>
      </div>

      <nav aria-label="Profile links" className="flex flex-wrap gap-2">
        {profileLinks.map(({ label, href }) => {
          const className = `${profileLinkClass} ${
            label === "Resume"
              ? "bg-black text-white shadow-[inset_0_0_0_1px_var(--border)] hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200"
              : label === "Mail"
                ? "bg-black/5 text-black shadow-[inset_0_0_0_1px_var(--border)] hover:bg-black/10 dark:bg-white/10 dark:text-white dark:hover:bg-white/15"
                : "bg-transparent text-black dark:text-white"
          } ${label === "X" ? "-ml-2" : ""} ${
            label === "GitHub" || label === "X" ? "group/profile-icon" : ""
          }`;
          const content = (
            <>
              {label === "Mail" && <Mail className="size-3.5" aria-hidden="true" />}
              {(label === "GitHub" || label === "X") && (
                <Image
                  src={label === "GitHub" ? "/github.svg" : "/twitter.svg"}
                  alt=""
                  width={24}
                  height={24}
                  className="size-6 opacity-100 transition-opacity duration-150 group-hover/profile-icon:opacity-70 group-focus-visible/profile-icon:opacity-70 dark:opacity-60 dark:group-hover/profile-icon:opacity-100 dark:group-focus-visible/profile-icon:opacity-100 dark:invert"
                />
              )}
              {(label === "Resume" || label === "Mail") && label}
            </>
          );

          if (label === "Resume") {
            return (
              <Link key={label} href={href} aria-label={label} className={className}>
                {content}
              </Link>
            );
          }

          return (
            <a
              key={label}
              href={href}
              aria-label={label}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel={href.startsWith("mailto:") ? undefined : "noreferrer"}
              className={className}
            >
              {content}
            </a>
          );
        })}
      </nav>

      <ContributionHeatmapSection />
    </section>
  )
}