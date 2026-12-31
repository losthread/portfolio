import { readFile } from "node:fs/promises";
import { join } from "node:path";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getBlogPosts } from "@/lib/blog";

type BlogPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getBlogPosts().map(({ slug }) => ({ slug }));
}

export default async function BlogPost({ params }: BlogPageProps) {
  const { slug } = await params;
  const blog = getBlogPosts().find((post) => post.slug === slug);

  if (!blog) {
    notFound();
  }

  const markdown = await readFile(
    join(process.cwd(), "content", "blog", blog.markdownFile),
    "utf8",
  );

  return (
    <article className="flex flex-col gap-5 lg:pl-3">
      <Link
        href="/blog"
        className="w-fit font-sans text-sm text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
      >
        ← Blogs
      </Link>
      <div className="research-markdown blog-markdown">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            h1: ({ children }) => (
              <h1>
                <span>{children}</span>
              </h1>
            ),
            a: ({ href, children }) => {
              const isExternal = href?.startsWith("http");
              return (
                <a
                  href={href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noreferrer" : undefined}
                >
                  {children}
                </a>
              );
            },
          }}
        >
          {markdown}
        </ReactMarkdown>
      </div>
    </article>
  );
}
