import React from "react";
import Image from "next/image";
import Link from "next/link";
import Crown from "./heroicons/Crown";
interface sectinItems {
  alt: string;
  src: string;
  title: string;
  href: string;
}
interface Props {
  items: sectinItems[];
}

export default function Subsciab({ items }: Props) {
  return (
    <section className=" grid grid-cols-2 gap-4  p-4 md:px-10 md:gap-6 md:grid-cols-4">
      {items.map((item, index) => (
        <div
          key={index}
          className="rounded-2xl  overflow-hidden shadow-lg shadow-red-600 "
        >
          <div className="relative ">
            <Image
              src={item.src}
              alt={item.alt}
              width={400}
              height={225}
              quality={75}
              sizes="(max-width: 768px) 50vw, 25vw"
              priority={index < 2}
              className="w-full h-auto object-cover"
            />
          </div>
          <h2 dir="ltr" className="text-slate-100 p-2 ">
            {item.title}
          </h2>
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer nofollow"
            aria-label={`اشترك الآن في باقة ${item.title} عبر واتساب`}
            className="bg-red-600 hover:bg-red-700 transition-colors py-1.5 text-slate-100 m-2 rounded-md border-2 border-red-600 flex items-center justify-center gap-2 font-bold"
          >
            <Crown aria-hidden="true" />
            <span>اشترك الان</span>
          </a>
        </div>
      ))}
    </section>
  );
}
