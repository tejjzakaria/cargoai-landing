"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Sets data-seen="true" once, when the block is well in view. Only decoration may depend on it. */
export function Seen({ className = "", children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState<boolean>();

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setSeen(entry.isIntersecting);
        if (entry.isIntersecting) observer.disconnect();
      },
      { threshold: 0.45 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} data-seen={seen} className={className}>
      {children}
    </div>
  );
}
