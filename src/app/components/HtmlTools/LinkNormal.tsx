import Link from "next/link";
import { ChevronLeft } from "lucide-react";

interface Props {
  children: string;
  href: string;
  className?: string; // حرف N كبير + علامة ? ليكون اختيارياً
}

export default function LinkNormal({ children, href, className = "" }: Props) {
  return (
    <Link
      href={href}
      className={`inline-flex justify-between items-center gap-1 text-slate-200 hover:text-red-500 transition ${className}`}
    >
      <ChevronLeft size={18} className="text-red-600 font-medium" aria-hidden="true" />
      {children}
    </Link>
  );
}
