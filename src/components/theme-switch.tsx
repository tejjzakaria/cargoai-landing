"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect } from "react";

type Labels = { toLight: string; toDark: string; light: string; dark: string };

const media = "(prefers-color-scheme: light)";

/**
 * Sets the theme before the first paint: the visitor's own choice if they made one, otherwise their device setting.
 * The choice is kept in localStorage on the visitor's device; nothing is sent anywhere.
 */
export const themeScript = `(function(){var d=document.documentElement;try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark")t=matchMedia("${media}").matches?"light":"dark";d.dataset.theme=t}catch(e){d.dataset.theme="dark"}})()`;

function toggle() {
  const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {}
}

/**
 * A button that switches between the dark and the light theme. What it shows comes from CSS
 * (only-dark / only-light), so the server and the browser render the same thing.
 */
export function ThemeSwitch({ labels, variant, className = "" }: { labels: Labels; variant: "icon" | "row"; className?: string }) {
  // Until the visitor picks a theme, follow their device when it changes.
  useEffect(() => {
    const query = window.matchMedia(media);
    const follow = () => {
      try {
        if (localStorage.getItem("theme")) return;
      } catch {}
      document.documentElement.dataset.theme = query.matches ? "light" : "dark";
    };
    query.addEventListener("change", follow);
    return () => query.removeEventListener("change", follow);
  }, []);

  if (variant === "icon") {
    return (
      <button type="button" onClick={toggle} className={`glass grid size-11 shrink-0 place-items-center rounded-full focus-visible:rounded-full ${className}`}>
        <Sun aria-hidden className="only-dark size-5" />
        <Moon aria-hidden className="only-light size-5" />
        <span className="only-dark sr-only">{labels.toLight}</span>
        <span className="only-light sr-only">{labels.toDark}</span>
      </button>
    );
  }
  return (
    <button type="button" onClick={toggle} className={`flex min-h-14 w-full items-center gap-3 rounded-2xl px-4 text-lg font-medium hover:bg-ink/8 ${className}`}>
      <Sun aria-hidden className="only-dark size-5 text-accent" />
      <Moon aria-hidden className="only-light size-5 text-accent" />
      <span className="only-dark">{labels.light}</span>
      <span className="only-light">{labels.dark}</span>
    </button>
  );
}
