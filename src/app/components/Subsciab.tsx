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
    <section className=" grid grid-cols-2 gap-4 p-4">
      {items.map((item, index) => (
        <div
          key={index}
          className="rounded-2xl  overflow-hidden shadow-lg shadow-red-600 "
        >
          <div className="relative ">
            <Image width={500} height={300} alt={item.alt} src={item.src} />
          </div>
          <h2 dir="ltr" className="text-slate-100 p-2 ">
            {item.title}
          </h2>
          <Link
            href={item.href}
            className="bg-red-600 py-1.5 text-slate-100 m-2 rounded-md border-2 border-red-600 flex justify-center gap-2"
          >
            <Crown />
            اشترك الان
          </Link>
        </div>
      ))}
    </section>
  );
}
