import Image from "next/image";

/** The supplied logo files, never redrawn. */
export function Logo({ on, alt = "CargoAI", priority = false }: { on: "light" | "dark"; alt?: string; priority?: boolean }) {
  return (
    <Image
      src={`/brand/logo-for-${on}-backgrounds.svg`}
      alt={alt}
      width={373}
      height={110}
      loading={priority ? "eager" : "lazy"}
      className="-ml-[5px] max-w-none"
      style={{ height: "2.75rem", width: "auto" }}
    />
  );
}
