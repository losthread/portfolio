import Link from "next/link";
import { getBlogPosts } from "@/lib/blog";

export default async function Blog() {
	const blogs = await getBlogPosts();

	return (
		<section className="flex flex-col gap-8 lg:pl-3">
			<div className="flex flex-col gap-3">
				<Link
					href="/"
					className="page-reveal-link w-fit font-sans text-sm text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
				>
					← Home
				</Link>
				<div className="flex flex-col gap-4">
					<h1 className="w-fit self-start font-caveat text-[32px] leading-[1.1] font-semibold tracking-wide text-foreground dark:text-white/80 lg:text-[42px]">
						Blogs
					</h1>
					<p className="font-jetbrains-mono text-sm leading-relaxed opacity-75 dark:text-white/70 dark:opacity-100 sm:text-[15px] lg:text-base">
						Thoughts on programming, systems, security, and things I&apos;m learning.
					</p>
				</div>
			</div>

			{blogs.length === 0 ? (
				<p className="font-sans text-[15px] opacity-75 dark:text-white/70 dark:opacity-100 lg:text-base">No blogs yet.</p>
			) : (
				<div className="border-y border-border">
					{blogs.map((blog) => (
						<article key={blog.slug} className="page-reveal-link border-b border-border py-5 last:border-b-0 sm:py-6">
							<time
								dateTime={blog.dateTime}
								className="mb-2 block font-sans text-[10px] font-normal uppercase tracking-[0.06em] text-muted-foreground dark:text-white/55 sm:text-xs"
							>
								{blog.date}
							</time>
							<h2 className="font-sans text-lg font-normal leading-snug text-foreground/80 sm:text-xl dark:text-white/75">
								<Link
									href={`/blog/${blog.slug}`}
									className="underline decoration-foreground/25 underline-offset-4 transition-colors hover:decoration-foreground dark:text-white/70"
								>
									{blog.title}
								</Link>
							</h2>
						</article>
					))}
				</div>
			)}
		</section>
	);
}