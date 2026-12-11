import React from 'react'
import H2 from '../HtmlTools/H2'
import Border_Row from '../HtmlTools/Border_Row'
import LinkNormal from '../HtmlTools/LinkNormal';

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
    <div className="w-1/2 md:w-50 ">
      <H2>{title}</H2>
       <Border_Row width="w-30" />
      <ul className="mt-3 ">
        {links.map((link, index) => (
          <li key={index}>
            <LinkNormal 
              href={link.href} 
            >
              {link.label}
            </LinkNormal>
          </li>
        ))}
      </ul>
    </div>
  )
}
