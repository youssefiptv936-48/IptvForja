import React from "react";
import CheckIcon from "./heroicons/CheckIcon";

interface PriceItem {
  month: string;
  link: string;
  mad: string | number;
}

interface Props {
  items: PriceItem[];
}

const features = [
  "قنوات أكثر من 46,565",
  "أفلام أكثر من 153,859",
  "مسلسلات أكثر من 39,949",
  "تحديثات يومية تلقائية",
  "دعم فني متاح 24/7",
];

export default function Subsciab({ items }: Props) {
  return (
    <section
      aria-labelledby="pricing-title"
      className="mt-24 px-4  flex flex-col items-center"
    >
      <div className="text-center mb-12">
        <span className="text-red-500 text-xs font-black tracking-[3px]">
          PREMIUM SUBSCRIPTIONS
        </span>

        <h2
          id="pricing-title"
          className="text-3xl md:text-5xl font-black text-white mt-3"
        >
          باقات الاشتراك
        </h2>

        <div className="w-16 h-1 bg-red-600 mx-auto mt-5 rounded-full" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 w-full max-w-6xl">
        {items.map((item, index) => (
          <article
            key={index}
            className="group relative flex flex-col justify-between shadow-lg shadow-red-600
            bg-[#101010] border border-zinc-800
            hover:border-red-600 rounded-2xl overflow-hidden
            transition-all duration-300 hover:-translate-y-2
            hover:shadow-[0_15px_40px_rgba(220,38,38,0.12)]"
          >
            {/* Top decoration */}
            <div className="h-1 w-full bg-linear-to-r from-transparent via-red-600 to-transparent" />

            <div className="p-5">
              {/* Plan heading */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-xs text-zinc-500 font-bold mb-2">
                    IPTV PACKAGE
                  </p>

                  <h3 className="text-2xl font-black text-white group-hover:text-red-500 transition-colors">
                    {item.month}
                  </h3>
                </div>

                <div className="w-11 h-11 rounded-xl bg-red-600/10 border border-red-600/20 flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="23"
                    height="23"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-red-500"
                  >
                    <rect x="3" y="4" width="18" height="13" rx="2" />
                    <path d="M8 21h8M12 17v4" />
                  </svg>
                </div>
              </div>

              {/* Availability */}
              <div className="flex items-center gap-2 mb-6">
                <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.7)]" />
                <span className="text-xs text-green-400 font-bold">
                  متوفر الآن
                </span>
              </div>

              {/* Price */}
              <div className="bg-linear-to-br from-[#1c1111] to-[#111111] border border-red-900/40 rounded-xl p-4 mb-7">
                <p className="text-xs text-zinc-400 mb-2">سعر الاشتراك</p>

                <div className="flex items-baseline gap-1">
                  <span className="text-xl font-black text-red-500">99.</span>
                  <strong className="text-4xl font-black text-white tracking-tight">
                    {item.mad}
                  </strong>

                  <span className="text-sm text-zinc-400 font-bold mr-1">
                    درهم
                  </span>
                </div>
              </div>

              {/* Features */}
              <div>
                <p className="text-xs text-zinc-500 font-black mb-4">
                  ماذا تتضمن الباقة؟
                </p>

                <ul className="space-y-4">
                  {features.map((text, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <span className="flex items-center justify-center w-5 h-5 shrink-0 rounded-full bg-red-600/15 text-red-500">
                        <CheckIcon />
                      </span>

                      <span className="text-[13px] font-bold text-zinc-300">
                        {text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Button */}
            <div className="px-5 pb-5">
              <div className="border-t border-zinc-800 mb-5" />

              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer nofollow"
                aria-label={`اشترك الآن في باقة ${item.month} بسعر ${item.mad}.99 درهم`}
                className="relative overflow-hidden flex items-center justify-center
                w-full py-3.5 rounded-xl
                bg-linear-to-r from-red-700 to-red-600
                text-white font-black text-base
                shadow-lg shadow-red-950/30
                transition-all duration-300
                hover:from-red-600 hover:to-red-500
                hover:shadow-red-600/25
                active:scale-95"
              >
                <span className="relative z-10">اشترك الآن</span>
              </a>

              <p className="text-center text-[10px] text-zinc-600 mt-3">
                IPTVFORJA · PREMIUM EXPERIENCE
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
