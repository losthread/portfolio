import { Coffee } from "lucide-react";

export default function CoffeeIcon() {
  return (
    <span
      role="img"
      aria-label="Coffee link coming soon"
      title="Coffee link coming soon"
      className="ml-auto inline-flex h-8 w-9 shrink-0 items-center justify-center rounded-full text-muted-foreground sm:hidden"
    >
      <Coffee className="size-6" aria-hidden="true" />
    </span>
  );
}
