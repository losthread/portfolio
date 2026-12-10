import TechStackMarquee from "@/components/techstack"
import Image from "next/image";
import Link from "next/link";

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
          className="page-reveal-image size-16 shrink-0 rounded-full object-cover md:size-20 lg:size-24"
        />
        <div className="flex min-w-0 flex-col gap-1 sm:gap-2 lg:gap-1">
          <h1 className="font-caveat text-left text-4xl md:text-5xl lg:text-6xl text-black dark:text-white">Parth Naik</h1>
          <h2 className="font-jetbrains-mono text-left text-sm md:text-lg lg:text-xl opacity-75 font-medium text-black dark:text-white dark:opacity-100">
            <span className="sm:hidden">Security Researcher</span>
            <span className="hidden sm:inline">Software Engineer &amp; Security Researcher</span>
          </h2>
        </div>
      </div>

      <div className="mt-2 flex flex-col gap-3 font-sans text-[16.5px] leading-normal opacity-100 text-black/70 dark:text-white/70 sm:mt-0 sm:text-base lg:gap-4 lg:text-[19px]">
        <p>
          Hi, I&apos;m Parth Naik, a 17-year-old <Link href="/projects" className="text-black underline decoration-black/50 decoration-1 underline-offset-4 dark:text-white dark:decoration-white/30">software engineer</Link> and <Link href="/research" className="text-black underline decoration-black/50 decoration-1 underline-offset-4 dark:text-white dark:decoration-white/30">cybersecurity researcher</Link> with a knack for open source software.
          I enjoy recreational programming - bonus if my work ends up being useful.
          I also spend some of my time solving CTFs and red teaming labs.
        </p>

        <p>
          I mainly work with <span className="text-black dark:text-white">Python, C++, Go, and Typescript</span>.
          Juggling between Web Apps, low level systems, scripting, infra, reverse engineering and pentesting.
          Currently working on a harness for black box penetration testing.
          Most of my work is public on <a className="underline decoration-black/50 decoration-1 underline-offset-4 text-black dark:text-white dark:decoration-white/30" href="https://github.com/losthread">GitHub</a>.
        </p>

        <p>
          Apart from tech - I enjoy playing football, chess, watching anime and listening to music.
          I am a core believer of pessimism and absurdism.
        </p>
      </div>

      <TechStackMarquee />
    </section>
  )
}