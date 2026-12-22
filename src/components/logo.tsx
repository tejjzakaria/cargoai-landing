import Image from "next/image";

function LogoFile({ on, alt, priority, className = "" }: { on: "light" | "dark"; alt: string; priority: boolean; className?: string }) {
  return (
    <Image
      src={`/brand/logo-for-${on}-backgrounds.svg`}
      alt={alt}
      width={373}
      height={110}
      loading={priority ? "eager" : "lazy"}
      className={`-ml-[5px] max-w-none ${className}`}
      style={{ height: "2.75rem", width: "auto" }}
    />
  );
}

/**
 * The supplied logo files, never redrawn.
 * on="auto" follows the theme: the file for dark backgrounds in the dark theme, the one for light backgrounds in the light theme.
 */
export function Logo({ on, alt = "CargoAI", priority = false }: { on: "light" | "dark" | "auto"; alt?: string; priority?: boolean }) {
  if (on !== "auto") return <LogoFile on={on} alt={alt} priority={priority} />;
  return (
    <>
      <LogoFile on="dark" alt={alt} priority={priority} className="only-dark" />
      <LogoFile on="light" alt={alt} priority={priority} className="only-light" />
    </>
  );
}
