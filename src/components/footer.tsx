import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const socialLinks = [
	{ href: "https://github.com/losthread", label: "GitHub", icon: "/github.svg", invertInDark: true },
	{ href: "https://x.com/losthr3ad", label: "Twitter", icon: "/twitter.svg", invertInDark: true },
	{ href: "mailto:Parthnaik.office@gmail.com", label: "Mail", icon: "/mail.svg", invertInDark: true },
	{ href: "https://discord.com/users/1187065490867245146", label: "Discord", icon: "/discord.svg", invertInDark: false },
];

const friendLinks = [
	{
		name: "Xevrion",
		username: "xevrion",
		href: "https://xevrion.dev/",
		fallback: "Xevrion",
	},
	{
		name: "Simba",
		username: "simbabimba-dev",
		href: "https://simba.qzz.io/",
		fallback: "Simba",
	},
	{
		name: "X3r0Day",
		username: "X3r0Day",
		href: "https://x3r0day.me/",
		fallback: "X3r0day",
	},
	{
		name: "Ved",
		username: "ved-in",
		href: "https://ved-in.github.io/",
		fallback: "Ved-in",
	},
];

export default function Footer() {
	return (
		<footer className="page-reveal-card lg:mt-4 flex flex-col justify-center gap-4 pt-6 sm:pt-0 max-lg:gap-4 max-lg:pb-3">
			<section className="grid w-full grid-cols-[1fr_auto] items-center gap-x-0 gap-y-4 md:grid-cols-[1fr_auto_1fr] md:gap-x-2 md:gap-y-2">
				<div className="col-start-1 row-start-1 flex items-center gap-4">
					<span className="font-caveat text-lg font-semibold text-black/70 dark:text-white/70 sm:text-xl">Friends</span>
					<div className="flex items-center -space-x-1.5">
						{friendLinks.map(({ name, username, href, fallback }) => (
							<a
								key={username}
								href={href}
								target="_blank"
								rel="noreferrer"
								aria-label={`Visit ${fallback}'s portfolio`}
								className="group/friend relative z-0 rounded-full hover:z-10 focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
							>
								<Avatar className="size-7 ring-2 ring-background transition-transform duration-200 group-hover/friend:-translate-y-0.5 sm:size-8">
									<AvatarImage
										src={`https://github.com/${username}.png?size=80`}
										alt={`${name}'s GitHub avatar`}
									/>
									<AvatarFallback>{fallback}</AvatarFallback>
								</Avatar>
								<span className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-foreground px-2.5 py-1 font-jetbrains-mono text-[10px] text-background opacity-0 shadow-sm group-hover/friend:opacity-100 group-focus-visible/friend:opacity-100">
									{fallback}
								</span>
							</a>
						))}
					</div>
				</div>

				<nav aria-label="Footer navigation" className="col-start-2 row-start-1 flex items-center justify-end gap-0 md:col-span-1 md:col-start-2 md:row-start-1 md:justify-center">
					<a href="https://larpring.com/api/prev?from=losthread" className="inline-flex items-center justify-center rounded-lg px-1.5 py-2 font-jetbrains-mono text-[14px] text-muted-foreground underline transition-colors duration-300 ease-in-out hover:text-white md:px-2 md:text-xs lg:text-sm lg:no-underline">
						<span className="hidden md:inline">← </span>prev
					</a>
					<a href="https://larpring.com/api/random?from=losthread" className="inline-flex items-center justify-center rounded-lg px-1.5 py-2 font-jetbrains-mono text-[14px] text-muted-foreground underline transition-colors duration-300 ease-in-out hover:text-white md:px-2 md:text-xs lg:text-sm lg:no-underline">
						random
					</a>
					<a href="https://larpring.com/api/random?from=losthread" className="inline-flex items-center justify-center rounded-lg px-1.5 py-2 font-jetbrains-mono text-[14px] text-muted-foreground underline transition-colors duration-300 ease-in-out hover:text-white md:px-2 md:text-xs lg:text-sm lg:no-underline">
						next<span className="hidden md:inline"> →</span>
					</a>
				</nav>

				<nav aria-label="Social links" className="col-span-2 row-start-2 flex items-center justify-center gap-0 md:col-span-1 md:col-start-3 md:row-start-1 md:justify-end md:gap-1">
					{socialLinks.map(({ href, label, icon, invertInDark }) => (
						<a
							key={label}
							href={href}
							target={href.startsWith("mailto:") ? undefined : "_blank"}
							rel={href.startsWith("mailto:") ? undefined : "noreferrer"}
							aria-label={label}
							className="relative inline-flex size-11 shrink-0 items-center justify-center rounded-full p-0 transition-colors before:absolute before:-inset-0.5 before:rounded-full before:transition-colors before:content-[''] hover:before:bg-black/10 dark:hover:before:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:size-auto sm:p-1.5"
						>
							<Image
								src={icon}
								alt=""
								width={24}
								height={24}
								className={`relative z-10 size-6 object-contain sm:size-8${invertInDark ? " dark:invert" : ""}`}
							/>
						</a>
					))}
				</nav>
			</section>
		</footer>
	);
}