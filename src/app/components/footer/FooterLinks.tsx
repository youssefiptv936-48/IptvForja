
import React from "react";
import H2 from "../HtmlTools/H2";
import Border_Row from "../HtmlTools/Border_Row";
import LinkNormal from "../HtmlTools/LinkNormal";

interface LinkItem {
  label: string;
  href: string;
}

interface Props {
  title: string;
  links: LinkItem[];
}

export default function FooterLinks({ title, links }: Props) {
  return (
    <div className="w-1/2 md:w-50 px-2 group">

      {/* عنوان القسم */}
      <div className="mb-3">
        <H2>{title}</H2>

        <div className="mt-2 transition-all duration-300 group-hover:opacity-100">
          <Border_Row width="w-30" />
        </div>
      </div>

      {/* الروابط */}
      <ul className="mt-4 flex flex-col gap-3">

        {links.map((link, index) => (
          <li
            key={index}
            className="flex items-center gap-2 text-zinc-400 transition-all duration-300 hover:translate-x-[-3px] hover:text-red-500"
          >
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-red-600/70 transition-all duration-300 group-hover:bg-red-500"
              aria-hidden="true"
            />

            <LinkNormal href={link.href}>
              {link.label}
            </LinkNormal>
          </li>
        ))}

      </ul>
    </div>
  );
}
