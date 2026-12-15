import { ProjectCard } from "@/components/project-card";

const projects = [
  {
    title: "Agentic harness for pentesting",
    description: "A local harness for black-box pentest campaigns. You point it at a target you are allowed to test, give it scope and context, and it keeps testing on its own.",
    technologies: ["ReactJS", "TailwindCSS", "ShadCN UI", "Python", "FastAPI", "SQLite3", "OpenAI SDK", "Docker"],
    image: "/harness.png",
    lightImage: "/harness-light.png",
  },
  {
    title: "Classical Chess Engine",
    description: "A fast, classical chess engine around 1000-1200 elo in Go, generates pseudo-legal moves for all pieces, filters them into legal moves, and also handles special moves including castling, en passant, and promotions",
    technologies: ["Go", "Typescript", "TailwindCSS", "NextJS", "Docker"],
    image: "/vanguard.png",
    github: "https://github.com/losthread/vanguard",
    liveUrl: "https://losthread.github.io/vanguard/",
    lightImage: "/vanguard-light.png",
  },
  {
    title: "CHIP-8 Emulator",
    description: "A CHIP-8 Emulator written in c++ with all 35 opcodes and SDL3 for graphics. Keyboard input and sound supported.",
    technologies: ["C++"],
    github: "https://github.com/losthread/chip8-emulator",
    image: "/chip8.png",
  },
  {
    title: "Anti-yapping Discord Bot",
    description: "A discord bot to call you out for yapping too much, and remind you that you actually have a life outside Discord. Touch grass or get back to work.",
    technologies: ["Typescript", "DiscordJS"],
    image: "/yap-police.png",
    github: "https://github.com/losthread/anti-yapping-bot",
    liveUrl: "https://discord.com/oauth2/authorize?client_id=1578398109548023898",
    liveLabel: "Install",
    lightImage: "/yap-police-light.png",
  },
  {
    title: "POSIX-Compliant Shell",
    description:
      "A lightweight, custom Unix shell built from scratch in C to explore low level process creation, input tokenization, parsing, and core system calls.",
    technologies: ["Bash", "Makefile", "C"],
    github: "https://github.com/losthread/psh",
    image: "/psh.png",
  },
  {
    title: "Distributed Payment System",
    description:
    "An event driven, microservices based distributed payment system.",
    technologies: ["Docker", "Redis", "Kafka", "PostgreSQL", "FastAPI", "Python"],
    github: "https://github.com/losthread/distributed-payment-system",
    image: "/mps.png",
  },
  {
    title: "OSINT deanonymizer",
    description:
    "A deterministic CLI OSINT tool to search and identify someone based on their public social profiles and history, given their username.",
    technologies: ["Python"],
    github: "https://github.com/losthread/recon",
    image: "/recon.png",
  },
  {
    title: "Spur: A URL shortener",
    description:
      "A modern URL shortener built with FastAPI, PostgreSQL, and React. Create short links, track clicks, manage URLs from a dashboard, and analyze usage through interactive charts.",
    technologies: ["ReactJS", "TailwindCSS", "ShadCN UI", "Python", "FastAPI", "Docker"],
    github: "https://github.com/losthread/spur",
    image: "/spur.png",
  },
] as const;

export default function Projects() {
  return (
    <section className="flex flex-col gap-6 lg:pl-3">
      <div className="flex flex-col gap-1">
        <h1 className="group relative inline-flex w-fit self-start px-3 py-1 lg:px-4 lg:py-2 sm:mb-4 -rotate-1 font-caveat text-4xl lg:text-5xl font-semibold tracking-wide transition-transform duration-300 ease-in-out hover:translate-x-1 hover:translate-y-1 dark:hover:translate-x-0 dark:hover:translate-y-0">
          <span className="pointer-events-none absolute inset-0 -z-10 -rotate-3 rounded-lg border border-border bg-background shadow-[3px_3px_0_#d8cfbb] transition-shadow duration-300 ease-in-out group-hover:shadow-none dark:bg-card dark:shadow-[3px_3px_0_rgba(0,0,0,0.35)] lg:shadow-[5px_5px_0_#d8cfbb] lg:dark:shadow-[4px_4px_0_rgba(0,0,0,0.35)] dark:group-hover:shadow-none" />
          <span className="relative z-10 ">Builds</span>
        </h1>
        <p className="font-jetbrains-mono text-base sm:text-lg leading-relaxed dark:leading-[1.75] opacity-75 mt-4">
          A collection of things I have built and worked on.
        </p>
      </div>

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-10">
        {projects.map((project) => (
          <ProjectCard
            key={project.title}
            title={project.title}
            description={project.description}
            technologies={project.technologies}
            github={"github" in project ? project.github : undefined}
            liveUrl={"liveUrl" in project ? project.liveUrl : undefined}
            liveLabel={"liveLabel" in project ? project.liveLabel : undefined}
            image={project.image}
            lightImage={"lightImage" in project ? project.lightImage : undefined}
          />
        ))}
      </div>
    </section>
  );
}
