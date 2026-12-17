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
    <footer className="mt-16 border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-xs font-extrabold text-white">
              კ
            </span>
            <span>კალამი.ბლოგი</span>
          </Link>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
            პერსონალური ბლოგი ვებ-ტექნოლოგიების, Next.js-ისა და თანამედროვე ციფრული პროდუქტების შესახებ.
          </p>
        </div>

        <nav aria-label="ფუტერის ნავიგაცია">
          <h2 className="text-sm font-semibold tracking-wide text-slate-900 uppercase dark:text-slate-100">
            ნავიგაცია
          </h2>
          <ul className="mt-3 space-y-2">
            {FOOTER_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold tracking-wide text-slate-900 uppercase dark:text-slate-100">
            პლატფორმა
          </h2>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
            აწყობილია Next.js App Router-ით, SSR/CSR კომპონენტებით და სრული CRUD მხარდაჭერით.
          </p>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-500">
            API წყარო: JSONPlaceholder REST API
          </p>
        </div>
      </div>

      <div className="border-t border-slate-200/80 py-5 dark:border-slate-800/80">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-xs text-slate-500 sm:flex-row sm:px-6 dark:text-slate-400">
          <p>© {currentYear} კალამი.ბლოგი — ყველა უფლება დაცულია.</p>
          <p>შექმნილია მესამე მოდულის ფინალური პროექტისთვის</p>
        </div>
      </div>
    </footer>
  );
}
