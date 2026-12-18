
import type { ReactNode } from "react";

interface Props {
  number: number | string;
  children: ReactNode;
  description: string;
}

export default function StatsCard({
  number,
  children,
  description,
}: Props) {
  return (
    <div
      className="
        group
        flex
        flex-col
        items-center
        justify-center
        px-4
        py-3
        border-x
        border-dashed
        border-white/15
        transition-all
        duration-300
        hover:border-red-600/50
      "
    >
      <h3
        className="
          mb-1
          text-2xl
          font-extrabold
          text-red-600
          transition-transform
          duration-300
          group-hover:scale-110
        "
      >
        {number}
      </h3>

      <p
        className="
          mb-3
          text-center
          text-sm
          font-medium
          text-slate-300
          transition-colors
          duration-300
          group-hover:text-white
        "
      >
        {description}
      </p>

      <div
        className="
          text-red-600
          transition-all
          duration-300
          group-hover:-translate-y-1
          group-hover:text-red-500
        "
      >
        {children}
      </div>
    </div>
  );
}
