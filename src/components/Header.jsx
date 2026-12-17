"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { href: "/", label: "მთავარი" },
  { href: "/posts", label: "სტატიები" },
  { href: "/about", label: "ჩვენ შესახებ" },
  { href: "/contact", label: "კონტაქტი" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActiveLink = (href) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  return (
    <header className="border-b border-stone-200 bg-[#f7f5f0] dark:border-stone-800 dark:bg-[#141311]">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
        <Link
          href="/"
          className="text-xl font-extrabold tracking-tight text-stone-900 dark:text-stone-100"
        >
          კალამი<span className="text-orange-700 dark:text-orange-500">.</span>
        </Link>

        <nav aria-label="მთავარი ნავიგაცია" className="hidden md:block">
          <ul className="flex items-center gap-6">
            {NAV_LINKS.map((link) => {
              const active = isActiveLink(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`border-b-2 pb-1 text-sm transition-colors ${
                      active
                        ? "border-orange-700 font-semibold text-stone-900 dark:border-orange-500 dark:text-white"
                        : "border-transparent text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={isMenuOpen ? "მენიუს დახურვა" : "მენიუს გახსნა"}
          className="inline-flex items-center justify-center rounded-md border border-stone-300 p-2 text-stone-700 hover:bg-stone-200/60 md:hidden dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-800"
        >
          {isMenuOpen ? (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {isMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="მობილური ნავიგაცია"
          className="border-t border-stone-200 bg-[#f7f5f0] px-4 py-3 md:hidden dark:border-stone-800 dark:bg-[#141311]"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const active = isActiveLink(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`block rounded-md px-3 py-2 text-sm ${
                      active
                        ? "bg-stone-200/70 font-semibold text-stone-900 dark:bg-stone-800 dark:text-white"
                        : "text-stone-700 hover:bg-stone-200/40 dark:text-stone-300 dark:hover:bg-stone-800/60"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
