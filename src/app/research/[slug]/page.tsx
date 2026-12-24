import { readFile } from "node:fs/promises";
import { join } from "node:path";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { notFound } from "next/navigation";
import Link from "next/link";
import { researchWriteups } from "@/lib/research";
import { HoverPreviewLink } from "@/components/hover-preview-link";

type ResearchWriteupPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return researchWriteups.map(({ slug }) => ({ slug }));
}

export default async function ResearchWriteupPage({
  params,
}: ResearchWriteupPageProps) {
  const { slug } = await params;
  const writeup = researchWriteups.find((item) => item.slug === slug);

  if (!writeup) {
    notFound();
  }

  const markdown = await readFile(
    join(process.cwd(), "content", "research", writeup.markdownFile),
    "utf8",
  );

  return (
    <article className="flex flex-col gap-5 lg:pl-3">
      <Link
        href="/research"
        className="w-fit font-sans text-sm text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
      >
        ← Research
      </Link>
      <div className="research-markdown">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            h1: ({ children }) => (
              <h1>
                <span>{children}</span>
                <time dateTime={writeup.dateTime}>{writeup.date}</time>
              </h1>
            ),
            a: ({ href, title, children }) =>
              href ? (
                <HoverPreviewLink href={href} title={title}>
                  {children}
                </HoverPreviewLink>
              ) : (
                <a>{children}</a>
              ),
          }}
        >
          {markdown}
        </ReactMarkdown>
      </div>
    </article>
  );
}
