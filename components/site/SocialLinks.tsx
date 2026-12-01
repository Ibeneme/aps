"use client";

import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { SOCIAL } from "@/lib/site";

const LINKS = [
  { href: SOCIAL.facebook, label: "Facebook", Icon: FaFacebookF },
  { href: SOCIAL.instagram, label: "Instagram", Icon: FaInstagram },
  { href: SOCIAL.linkedin, label: "LinkedIn", Icon: FaLinkedinIn },
];

export function SocialLinks({ label, newTab }: { label: string; newTab: string }) {
  return (
    <ul className="mt-6 flex flex-wrap gap-2.5" aria-label={label}>
      {LINKS.map(({ href, label: name, Icon }) => (
        <li key={name}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${name} ${newTab}`}
            className="group inline-flex h-10 items-center gap-2 rounded-full border border-black/10 bg-[#f6f7f8] px-3.5 text-xs font-medium text-[#111] transition-colors hover:border-[#7bc490] hover:bg-[#98d8aa] hover:font-semibold hover:text-[#111] dark:border-white/10 dark:bg-[#18181b] dark:text-white dark:hover:border-[#98d8aa] dark:hover:bg-[#7bc490] dark:hover:text-[#111]"
          >
            <span className="grid h-5 w-5 place-items-center rounded-full bg-[#98d8aa]/30 text-[#23533a] transition-colors group-hover:bg-white/70 group-hover:text-[#111] dark:bg-[#7bc490]/20 dark:text-[#98d8aa] dark:group-hover:bg-[#111]/20 dark:group-hover:text-[#111]">
              <Icon aria-hidden className="h-3 w-3" />
            </span>
            <span>{name}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}