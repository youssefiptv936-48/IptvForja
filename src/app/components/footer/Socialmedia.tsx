
import type { ReactNode } from "react";

interface Props {
  ariaLabel: string;
  children: ReactNode;
  href: string;
}

export default function SocialMedia({
  href,
  ariaLabel,
  children,
}: Props) {
  return (
    <a
      href={href}
      aria-label={ariaLabel}
      title={ariaLabel}
      target="_blank"
      rel="noopener noreferrer"
      className="
        inline-flex
        h-11
        w-11
        shrink-0
        items-center
        justify-center
        rounded-xl
        border
        border-white/10
        bg-white bg-opacity-[4]
        text-xl
        text-slate-300
        shadow-sm
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-red-600/60
        hover:bg-red-600
        hover:text-white
        hover:shadow-lg
        hover:shadow-red-600/20
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-red-600
        focus-visible:ring-offset-2
        focus-visible:ring-offset-black
      "
    >
      {children}
    </a>
  );
}
