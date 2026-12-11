import Image from "next/image";
import Link from "next/link";

import Crown from "../heroicons/Crown";
import Gift from "../heroicons/Gift";

interface MarqueeItem {
  title: string;
}

interface Props {
  alt: string;
  src: string;
  title: string[];
  titlechannel: string;
  paragraph: string;
  parachannel: string;
  channelsports: MarqueeItem[];
}

export default function Grid({ src, alt, title, paragraph }: Props) {
  return (
    <section className=" grid md:grid-cols-2 md:gap-1 w-full min-h-[80vh] md:h-[50vh]  pt-5">
      <div className="relative h-[50vh] md:min-h-[60vh] flex ">
        <div className="relative h-full w-full ">
          <Image
            src={src}
            alt={alt}
            title="اشتراك IPTV المغرب - جودة 4K"
            fill
            priority
            quality={75}
            sizes="(max-width: 768px) 100vw, 50vw"
            blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg=="
            className="object-contain object-right md:object-cover"
          />
        </div>

        <div className="absolute left-0 w-[60%]  text-amber-50 h-full p-3 flex flex-col justify-center items-center sm:w-1/2">
          <h2 className="text-3xl font-bold">
            <span>{title[0]}</span>
            <br />
            <span className="text-red-600"> {title[1]}</span>
            <br />
            <span className="text-red-600">{title[2]}</span>
          </h2>

          <p className="m-1 pr-4 text-[14px] text-slate-200 leading-tight font-light">
            {paragraph}
          </p>

          <Link
            href="/abonnement-iptv"
            className="bg-red-600 py-1.5 w-full mt-1 rounded-md border-2 border-red-600 flex justify-center gap-2"
          >
            <Crown />
            اشترك الان
          </Link>

          <Link
            href="/Test-Iptv"
            className="py-1.5 w-full mt-1 rounded-md border-2 border-red-600 flex justify-center gap-2"
          >
            <Gift />
            شاهد مجانا
          </Link>
        </div>
      </div>
      <section className="flex items-center justify-center w-full  ">
        <div className=" w-[90%] shadow-lg shadow-red-600 overflow-hidden    rounded-xl text-white">
          <div className=" relative w-full h-40 md:h-1/2 bg-zinc-800 rounded-lg mb-4">
            <Image
              src="/images/beinsport.jpg"
              alt="بث مباشر قنوات بي إن سبورت beIN Sports جودة 4K بدون تقطيع"
              fill
              sizes="(max-width: 640px) 100vw, 50vw"
              quality={80}
              className="object-cover"
            />
          </div>

         <div className=" p-2 rounded-2xl ">
           <h3 className="text-xl font-bold mb-2">قنوات beINSport </h3>
          <p className="text-sm text-slate-400 mb-4">
            تابع جميع مباريات دوري أبطال أوروبا، الدوريات الخمس الكبرى، ومباريات
            المنتخب المغربي بتعليق عربي وجودة 4K بدون تقطيع.
          </p>

          <button className="w-full py-2 bg-red-600 rounded-lg font-bold">
            زر تجريبي
          </button>
         </div>
        </div>
      </section>
    </section>
  );
}
