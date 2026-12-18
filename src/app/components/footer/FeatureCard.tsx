
import { ReactNode } from "react";

interface FeatureCardProps {
  title: string;
  description: string;
  icon: ReactNode;
}

export default function FeatureCard({
  title,
  description,
  icon,
}: FeatureCardProps) {
  return (
    <div
      className="
        group
        relative
        flex
        min-h-24
        w-full
        items-center
        gap-4
        overflow-hidden
        rounded-xl
        border
        border-white/10
        bg-gradient-to-l
        from-[#171717]
        to-black
        p-5
        shadow-[inset_0_0_25px_rgba(220,38,38,0.06)]
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-red-600/60
        hover:shadow-[0_8px_30px_rgba(220,38,38,0.12)]
      "
    >
      {/* Text */}
      <div className="flex w-[80%] flex-col text-right">
        <h3
          className="
            text-lg
            font-bold
            text-white
            transition-colors
            duration-300
            group-hover:text-red-500
          "
        >
          {title}
        </h3>

        <p className="text-sm leading-7 text-slate-400 transition-colors duration-300 group-hover:text-slate-300">
          {description}
        </p>
      </div>

      {/* Icon */}
      <div
        className="
          flex
          h-14
          w-14
          shrink-0
          items-center
          justify-center
          rounded-xl
          border
          border-red-600/30
          bg-red-600/10
          text-3xl
          text-red-500
          transition-all
          duration-300
          group-hover:scale-110
          group-hover:border-red-600/70
          group-hover:bg-red-600
          group-hover:text-white
          group-hover:shadow-[0_0_20px_rgba(220,38,38,0.35)]
        "
      >
        {icon}
      </div>
    </div>
  );
}
