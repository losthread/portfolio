import Image from "next/image";
import { ExternalLink } from "lucide-react";

type ProjectCardProps = {
  title: string;
  description: string;
  technologies: readonly string[];
  github?: string;
  liveUrl?: string;
  liveLabel?: string;
  image: string;
  lightImage?: string;
};

const technologyIcons: Record<string, { logo: string; invertInDark: boolean; source?: "simple-icons" }> = {
  ReactJS: { logo: "react/react-original.svg", invertInDark: false },
  TailwindCSS: { logo: "tailwindcss/tailwindcss-original.svg", invertInDark: false },
  Typescript: { logo: "typescript/typescript-original.svg", invertInDark: false },
  DiscordJS: { logo: "discordjs/discordjs-original.svg", invertInDark: false },
  "ShadCN UI": { logo: "shadcnui", invertInDark: true, source: "simple-icons" },
  Python: { logo: "python/python-original.svg", invertInDark: false },
  FastAPI: { logo: "fastapi/fastapi-original.svg", invertInDark: false },
  Docker: { logo: "docker/docker-original.svg", invertInDark: false },
  Bash: { logo: "bash/bash-original.svg", invertInDark: true },
  C: { logo: "c/c-original.svg", invertInDark: false },
  "C++": { logo: "cplusplus/cplusplus-original.svg", invertInDark: false },
  Go: { logo: "go/go-original.svg", invertInDark: false },
  NextJS: { logo: "nextjs/nextjs-original.svg", invertInDark: true },
  Redis: { logo: "redis/redis-original.svg", invertInDark: false },
  Kafka: { logo: "apachekafka/apachekafka-original.svg", invertInDark: true },
  PostgreSQL: { logo: "postgresql/postgresql-original.svg", invertInDark: false },
  SQLite3: { logo: "sqlite/sqlite-original.svg", invertInDark: false },
};

export function ProjectCard({
  title,
  description,
  technologies,
  github,
  liveUrl,
  liveLabel = "Live",
  image,
  lightImage,
}: ProjectCardProps) {
  // Common image content to avoid duplication
  const imageContent = lightImage ? (
    <>
      <Image
        src={lightImage}
        alt={`${title} preview`}
        fill
        loading="eager"
        className="object-contain object-center dark:hidden"
        sizes="(max-width: 1024px) 100vw, 1024px"
      />
      <Image
        src={image}
        alt=""
        fill
        className="hidden object-contain object-center dark:block"
        sizes="(max-width: 1024px) 100vw, 1024px"
      />
    </>
  ) : (
    <Image
      src={image}
      alt={`${title} preview`}
      fill
      className="object-contain object-center"
      sizes="(max-width: 1024px) 100vw, 1024px"
    />
  );

  return (
    <article className="page-reveal-card relative z-10 flex flex-col gap-6 overflow-hidden rounded-xl border border-foreground/15 bg-background dark:border-white/15 dark:bg-card">
      {/* Conditionally render as an <a> if github exists, otherwise as a static <div> */}
      {github ? (
        <a
          href={github}
          target="_blank"
          rel="noreferrer"
          aria-label={`${title} preview on GitHub`}
          className="group relative block aspect-video w-full overflow-hidden border-b border-foreground/10 bg-foreground/5 dark:border-white/10 dark:bg-black"
        >
          {imageContent}
        </a>
      ) : (
        <div className="relative block aspect-video w-full overflow-hidden border-b border-foreground/10 bg-foreground/5 dark:border-white/10 dark:bg-black">
          {imageContent}
        </div>
      )}

      <div className="flex flex-col gap-4 lg:gap-3 p-5 lg:p-6 pt-1">
        <div className="flex items-center justify-between gap-2 lg:gap-4">
          <h2 className="min-w-0 wrap-break-words font-caveat text-2xl lg:text-3xl font-semibold leading-none">
            {title}
          </h2>

          <div className="flex shrink-0 items-center gap-2">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`${title} ${liveLabel === "Live" ? "live link" : liveLabel}`}
                title={liveLabel}
                className="group rounded-lg lg:p-2 transition10"
              >
                <ExternalLink
                  size={28}
                  aria-hidden="true"
                  className="size-6 md:size-7"
                />
              </a>
            )}
            {github && (
              <a
                href={github}
                target="_blank"
                rel="noreferrer"
                aria-label={`${title} on GitHub`}
                className="group rounded-lg lg:p-2 transition10"
              >
                <Image
                  src="/github.svg"
                  alt=""
                  width={24}
                  height={24}
                  className="size-6 object-contain dark:invert md:size-7"
                />
              </a>
            )}
          </div>
        </div>

        <p className="font-sans text-[15px] lg:text-base leading-relaxed opacity-80">
          {description}
        </p>

        <div className="flex flex-col items-start gap-2">
          <div className="flex flex-wrap gap-1.5">
            {technologies.map((technology) => (
              <span
                key={technology}
                className="inline-flex items-center gap-1.5 rounded-md bg-foreground/10 px-2 py-0.5 font-sans text-xs font-medium dark:bg-white/10"
              >
                {technologyIcons[technology] && (
                  <Image
                    src={
                      technologyIcons[technology].source === "simple-icons"
                        ? `https://cdn.simpleicons.org/${technologyIcons[technology].logo}`
                        : `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${technologyIcons[technology].logo}`
                    }
                    alt=""
                    width={20}
                    height={20}
                    unoptimized
                    className={`size-4 object-contain ${
                      technologyIcons[technology].invertInDark ? "dark:invert" : ""
                    }`}
                  />
                )}
                {technology}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}