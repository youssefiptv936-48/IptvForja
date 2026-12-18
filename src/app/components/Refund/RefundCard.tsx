import React from "react";
interface Props {
 children: React.ReactNode;
 title?:string;
 description:string;
}

export default function RefundCard({children,title,description}:Props) {
  return (
    
      <section className="mb-12 w-full rounded-2xl border border-white/10 bg-[#111214] p-6 md:p-8">
        <div className="mb-4 flex items-center gap-3">
           {children}
          <h2 className="text-xl font-bold">{title}</h2>
        </div>

        <p className="leading-8 text-gray-400">
          {description}

        </p>
      </section>
    
  );
}
