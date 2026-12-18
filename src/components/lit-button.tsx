import { ArrowRight } from "lucide-react";

/** The large main button with its halo. */
export function LitButton({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} className="group btn btn-lit">
      {children}
      <span className="grid size-9 place-items-center rounded-full bg-navy text-bright">
        <ArrowRight aria-hidden className="size-[1.1rem] transition-transform duration-200 group-hover:translate-x-0.5" />
      </span>
    </a>
  );
}
