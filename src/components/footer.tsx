import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import CoffeeIcon from "@/components/coffee-icon";

const friendLinks = [
	{
		id: "xevrion",
		name: "Xevrion",
		username: "xevrion",
		href: "https://xevrion.dev/",
		fallback: "Xevrion",
	},
	{
		id: "simba",
		name: "Simba",
		username: "simbabimba-dev",
		href: "https://simba.qzz.io/",
		fallback: "Simba",
	},
	{
		id: "x3r0day",
		name: "X3r0Day",
		username: "X3r0Day",
		href: "https://x3r0day.me/",
		fallback: "X3r0day",
	},
	{
		id: "ved",
		name: "Ved",
		username: "ved-in",
		href: "https://ved-in.github.io/",
		fallback: "Ved-in",
	},
	{
		id: "mohit-samant",
		name: "Mohit Samant",
		username: "gxlactuss",
		href: "https://mohitsamant.me/",
		fallback: "Mohit",
	},
	{
		id: "yuga",
		name: "Yuga",
		avatarSrc: "https://yugasai.dev/images/pfp-light.jpg",
		href: "https://yugasai.dev/",
		fallback: "Yuga",
	},
	{
		id: "chish",
		name: "Chish",
		username: "chishxd",
		href: "https://chish.dev/",
		fallback: "Chish",
	},
	{
		id: "meharwanfr",
		name: "Mehar",
		username: "meharwanfr",
		href: "https://mehar.tech/",
		fallback: "Mehar",
	},
	{
		id: "quantinium3",
		name: "Quantinium",
		username: "quantinium3",
		href: "https://quantinium.dev/",
		fallback: "Quantinium",
	},
	{
		id: "0xn1nja",
		name: "Abhimanyu",
		username: "0xN1nja",
		href: "https://www.0xn1nja.dev/",
		fallback: "0xN1nja",
	},
];

export default function Footer() {
	return (
		<footer className="page-reveal-card md:mt-6 lg:mt-6 flex flex-col justify-center gap-4 pt-6 sm:pt-0 max-lg:gap-4 max-lg:pb-3">
			<section className="flex w-full flex-col items-start justify-between gap-x-4 gap-y-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-y-3">
				<div className="flex w-full items-center gap-4 sm:w-auto">
					<span className="font-caveat text-lg font-semibold text-black/70 dark:text-white/70 sm:text-xl lg:text-[22px]">Friends</span>
					<div className="flex items-center -space-x-1.5">
						{friendLinks.map(({ id, name, username, avatarSrc, href, fallback }, index) => (
							<a
								key={id}
								href={href}
								target="_blank"
								rel="noreferrer"
								aria-label={`Visit ${fallback}'s portfolio`}
								className="group/friend relative z-0 rounded-full hover:z-10 focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
							>
								<Avatar
									className="footer-friend-icon size-7 ring-2 ring-background transition-transform duration-200 group-hover/friend:-translate-y-0.5"
									style={{ animationDelay: `${index * 40}ms` }}
								>
									<AvatarImage
										src={avatarSrc ?? `https://github.com/${username ?? id}.png?size=80`}
										alt={`${name}'s avatar`}
									/>
									<AvatarFallback>{fallback}</AvatarFallback>
								</Avatar>
								<span className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-foreground px-2.5 py-1 font-jetbrains-mono text-[10px] text-background opacity-0 shadow-sm group-hover/friend:opacity-100 group-focus-visible/friend:opacity-100">
									{fallback}
								</span>
							</a>
						))}
					</div>
					<CoffeeIcon />
				</div>
				<div className="order-first ml-0 flex shrink-0 items-center gap-4 text-black/55 dark:text-white/55 sm:order-none sm:ml-auto">
					<span className="relative inline-block -rotate-2 font-caveat text-xl font-semibold leading-none tracking-wide text-black dark:text-white sm:text-2xl">
						losthread
						<svg
							aria-hidden="true"
							className="pointer-events-none absolute -bottom-2 left-0 h-2.5 w-full overflow-visible"
							viewBox="0 0 120 12"
							preserveAspectRatio="none"
						>
							<path
								d="M2 8 C18 7, 28 1, 43 4 S72 10, 91 5 S108 2, 118 3"
								fill="none"
								stroke="currentColor"
								strokeWidth="1.2"
								strokeLinecap="round"
							/>
						</svg>
					</span>
					<span className="font-jetbrains-mono text-[13px] sm:text-xs">
						<span className="-mr-px inline-flex size-[1em] items-center justify-center align-middle font-sans text-[14px] leading-none">©</span>{" "}
						2027<span className="-ml-px sm:ml-0"> Parth Naik</span>
					</span>
				</div>
			</section>
		</footer>
	);
}