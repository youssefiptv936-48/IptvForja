import React from "react";
import Link from "next/link";
import { EuroIcon } from "../heroicons/EuroIcon";
import CheckIcon from "../heroicons/CheckIcon";

interface PriceItem {
  month: string;
  link: string;
  eur: string | number;
}

interface Props {
  items: PriceItem[];
}

export default function Price({ items }: Props) {
  return (
    <section 
      aria-labelledby="pricing-title" 
      className="flex flex-col items-center justify-center mt-20 px-4"
    >
      <h2 id="pricing-title" className="text-3xl font-black text-center text-slate-200 mb-10">
        باقات الاشتراك
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-6xl justify-items-center">
        {items.map((item, index) => (
          <article
            key={index}
            className="bg-black flex flex-col justify-between w-[85%] md:w-full p-5 border-2 border-solid border-red-600 hover:border-red-500 rounded-2xl"
          >
            <div>
              <h3 className="text-center text-3xl font-black text-slate-200 mb-1">
                {item.month}
              </h3>
              <p className="text-center text-xs text-emerald-400 font-bold mb-3">
                ● متوفر للتفعيل الفوري
              </p>

              <div
                className="h-1.5 w-16 mx-auto mb-5 bg-red-600"
                aria-hidden="true"
              ></div>

              <ul className="space-y-3 mb-6">
                {[
                  "قنوات أكثر من 46,565",
                  "أفلام أكثر من 153,859",
                  "مسلسلات أكثر من 39,949",
                  "تحديثات يومية تلقائية",
                  "دعم فني متاح 24/7",
                ].map((text, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <CheckIcon />
                    <span className="font-bold text-md text-zinc-100">{text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="flex justify-center items-baseline gap-1 mt-auto text-slate-200 border-t border-zinc-800 pt-4">
                <span className="text-xs text-zinc-300">سعر الاشتراك</span>
                <div className="flex items-baseline">
                  <span className="text-sm font-bold">.99</span>
                  <strong className="text-3xl font-black">{item.eur}</strong>
                </div>
                <EuroIcon className="text-slate-200" />
              </div>

              <div className="flex justify-center mt-5">
                <Link
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  aria-label={`اشترك الآن في باقة ${item.month} بسعر ${item.eur}.99 يورو`}
                  className="font-black text-lg w-full py-3 rounded-xl text-center block transition-colors bg-linear-to-r from-red-600 to-red-800 text-slate-200 hover:from-red-500"
                >
                  ابدأ الآن
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
