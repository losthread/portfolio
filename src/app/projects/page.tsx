import Link from "next/link";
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
    title: "Gameboy Emulator",
    description: "An emulator for the original 1989 Game Boy in c++ with all 512 opcodes keyboard input, audio and graphics (SDL3).",
    technologies: ["C++", "CMake", "SDL3"],
    github: "https://github.com/losthread/gameboy-emulator",
    image: "/gbe.png",
  },
  {
    title: "CHIP-8 Emulator",
    description: "A CHIP-8 Emulator written in c++ with all 35 opcodes and SDL3 for graphics. Keyboard input and sound supported.",
    technologies: ["C++", "SDL3"],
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
] as const;

export default function Projects() {
  return (
    <section className="flex flex-col gap-6 lg:pl-3">
      <div className="flex flex-col gap-3">
        <Link
          href="/"
          className="page-reveal-link w-fit font-sans text-sm text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
        >
          ← Home
        </Link>
        <div className="flex flex-col gap-4">
          <h1 className="w-fit self-start font-caveat text-[32px] leading-[1.1] font-semibold tracking-wide text-foreground dark:text-white/80 lg:text-[42px]">
            Builds
          </h1>
          <p className="font-jetbrains-mono text-sm leading-relaxed opacity-75 sm:text-[15px] dark:leading-[1.75] lg:text-base">
            A collection of things I have built and worked on.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-10">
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
