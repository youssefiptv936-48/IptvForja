
import React from "react";
import { BadgeCheck, Star, Quote } from "lucide-react";

interface review {
  fullName: string;
  descUser: string;
  subsciabDate: string;
}

interface Props {
  items: review[];
}

export default function Reviews({ items }: Props) {
  return (
    <section className="flex flex-col items-center py-10">
      <h2 className="text-2xl font-bold mb-3 text-white">
        آراء عملائنا
      </h2>

      <p className="text-sm text-gray-400 mb-6">
        تجارب وآراء عملائنا حول خدماتنا
      </p>

      <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-5 p-3">
        {items.map((item, index) => (
          <div
            key={index}
            className="relative flex flex-col rounded-2xl border border-red-600/30 bg-red-950/20 p-5 gap-4 text-slate-100 transition-all duration-300 hover:-translate-y-2 hover:border-red-600 hover:shadow-lg hover:shadow-red-600/15"
          >
            <div className="flex items-center justify-between">
              <Quote className="w-8 h-8 text-red-600/60" />

              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 text-amber-400"
                    fill="currentColor"
                    strokeWidth={0}
                  />
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-red-600/15 border border-red-600/30 flex items-center justify-center font-bold text-red-500">
                {item.fullName.charAt(0)}
              </div>

              <div>
                <h3 className="font-bold text-white">
                  {item.fullName}
                </h3>

                <div className="flex items-center gap-1 text-xs text-gray-400 mt-1">
                  <BadgeCheck className="w-4 h-4 text-green-500" />
                  <span>عميل موثوق</span>
                </div>
              </div>
            </div>

            <p className="text-sm text-gray-300 leading-8 flex-1">
              {item.descUser}
            </p>

            <div className="border-t border-white/10 pt-3">
              <span className="text-xs text-gray-500">
                تاريخ الاشتراك: {item.subsciabDate}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
