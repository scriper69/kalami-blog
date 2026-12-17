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
    <section className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
      <h1 className="text-3xl font-extrabold text-stone-900 dark:text-stone-100">
        დაფიქსირდა შეცდომა
      </h1>
      <p className="mt-3 text-sm text-stone-600 sm:text-base dark:text-stone-400">
        {error?.message ||
          "გვერდის ჩატვირთვისას მოულოდნელი პრობლემა წარმოიშვა. სცადეთ თავიდან."}
      </p>

      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={handleRetry}
          className="rounded-md bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-700 dark:bg-stone-100 dark:text-stone-900"
        >
          თავიდან ცდა
        </button>
        <Link
          href="/"
          className="rounded-md border border-stone-300 px-5 py-2.5 text-sm font-medium text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-800"
        >
          მთავარი გვერდი
        </Link>
      </div>
    </section>
  );
}
