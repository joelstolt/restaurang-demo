"use client";

import { useState } from "react";

type NavLink = {
  title: string;
  url: string;
};

type Props = {
  logo: string;
  navLinks: NavLink[];
  ctaText: string;
  ctaHref: string;
};

const NavbarDefaults: Props = {
  logo: "Wok House",
  navLinks: [
    { title: "Hem", url: "/" },
    { title: "Meny", url: "/meny" },
    { title: "Om oss", url: "/om" },
    { title: "Kontakt", url: "/kontakt" },
  ],
  ctaText: "Boka bord",
  ctaHref: "/kontakt",
};

export const Navbar = (props: Partial<Props>) => {
  const { logo, navLinks, ctaText, ctaHref } = { ...NavbarDefaults, ...props };
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-neutral-950 px-[5%]">
      <div className="mx-auto flex h-[72px] max-w-[1312px] items-center justify-between">
        <a href="/" className="font-serif text-2xl text-white tracking-wide">{logo}</a>
        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link, i) => (
            <a key={i} href={link.url} className="text-sm font-medium text-neutral-400 transition-colors hover:text-white">{link.title}</a>
          ))}
          <a href={ctaHref} className="rounded-sm bg-amber-700 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-amber-600">{ctaText}</a>
        </div>
        <button className="flex h-12 w-12 flex-col items-center justify-center lg:hidden" onClick={() => setIsOpen(!isOpen)}>
          <span className={"block h-0.5 w-6 bg-white transition-all duration-300 " + (isOpen ? "translate-y-[7px] -rotate-45" : "")} />
          <span className={"mt-[5px] block h-0.5 w-6 bg-white transition-all duration-300 " + (isOpen ? "opacity-0" : "")} />
          <span className={"mt-[5px] block h-0.5 w-6 bg-white transition-all duration-300 " + (isOpen ? "-translate-y-[7px] rotate-45" : "")} />
        </button>
      </div>
      <div className={"overflow-hidden transition-all duration-300 lg:hidden " + (isOpen ? "max-h-[400px] pb-6" : "max-h-0")}>
        {navLinks.map((link, i) => (
          <a key={i} href={link.url} className="block py-3 text-base text-neutral-300" onClick={() => setIsOpen(false)}>{link.title}</a>
        ))}
        <a href={ctaHref} className="mt-4 block rounded-sm bg-amber-700 px-5 py-3 text-center text-sm font-semibold text-white" onClick={() => setIsOpen(false)}>{ctaText}</a>
      </div>
    </nav>
  );
};