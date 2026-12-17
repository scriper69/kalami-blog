"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const FOOTER_LINKS = [
  { href: "/", label: "მთავარი" },
  { href: "/posts", label: "სტატიები" },
  { href: "/about", label: "ჩვენ შესახებ" },
  { href: "/contact", label: "კონტაქტი" },
];

export default function Footer() {
  const [currentYear, setCurrentYear] = useState(2026);

  useEffect(() => {
    let active = true;
    async function syncYear() {
      const year = new Date().getFullYear();
      if (active) {
        setCurrentYear(year);
      }
    }
    syncYear();
    return () => {
      active = false;
    };
  }, []);

  return (
    <footer className="mt-16 border-t border-stone-200 bg-[#f0ede6] dark:border-stone-800 dark:bg-[#191714]">
      <div className="mx-auto flex max-w-5xl flex-col justify-between gap-6 px-4 py-10 sm:flex-row sm:items-center sm:px-6">
        <div>
          <Link
            href="/"
            className="text-lg font-extrabold text-stone-900 dark:text-stone-100"
          >
            კალამი<span className="text-orange-700 dark:text-orange-500">.</span>
          </Link>
          <p className="mt-1.5 max-w-sm text-sm text-stone-600 dark:text-stone-400">
            პერსონალური ბლოგი ტექნოლოგიების, დიზაინისა და ყოველდღიური დაკვირვებების შესახებ.
          </p>
        </div>

        <nav aria-label="ფუტერის ნავიგაცია">
          <ul className="flex flex-wrap gap-5">
            {FOOTER_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-stone-700 hover:text-orange-700 dark:text-stone-300 dark:hover:text-orange-400"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-stone-200/80 py-4 dark:border-stone-800">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 text-xs text-stone-500 sm:flex-row sm:px-6 dark:text-stone-400">
          <p>© {currentYear} კალამი — ყველა უფლება დაცულია</p>
          <p>თბილისი</p>
        </div>
      </div>
    </footer>
  );
}
