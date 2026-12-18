import React from 'react'
interface Props {
    title?:string;
    children: React.ReactNode;
    className?:string;
}
export default function Number({children,title,className}:Props) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-600/15 text-sm font-bold text-red-500 ${className=""}`}>
        {children}
    </span>
      <h2 className="text-xl font-bold text-white">{title}</h2>
    </div>
  )
}
