"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({ error, retry, reset }) {
  useEffect(() => {
    console.error("აპლიკაციის შეცდომა:", error);
  }, [error]);

  const handleRetry = () => {
    if (typeof retry === "function") {
      retry();
    } else if (typeof reset === "function") {
      reset();
    }
  };

  return (
    <section className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-16 text-center">
      <span className="rounded-full bg-rose-100 px-4 py-1 text-xs font-semibold text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
        დაფიქსირდა შეცდომა
      </span>
      <h1 className="mt-4 text-3xl font-extrabold text-slate-900 dark:text-white">
        უი, რაღაც შეცდომა მოხდა
      </h1>
      <p className="mt-3 text-sm text-slate-600 sm:text-base dark:text-slate-400">
        {error?.message ||
          "გვერდის ჩატვირთვისას მოულოდნელი პრობლემა წარმოიშვა. სცადეთ თავიდან."}
      </p>

      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={handleRetry}
          className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
        >
          თავიდან ცდა
        </button>
        <Link
          href="/"
          className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          მთავარ გვერდზე დაბრუნება
        </Link>
      </div>
    </section>
  );
}
