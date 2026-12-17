import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[65vh] max-w-2xl flex-col items-center justify-center px-4 py-16 text-center">
      <p className="text-6xl font-extrabold text-blue-600 dark:text-blue-400">
        404
      </p>
      <h1 className="mt-4 text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
        გვერდი ვერ მოიძებნა
      </h1>
      <p className="mt-3 text-sm text-slate-600 sm:text-base dark:text-slate-400">
        სამწუხაროდ, მოთხოვნილი მისამართი ან სტატია არ არსებობს ან გადატანილია სხვა ბმულზე.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
        >
          მთავარი გვერდი
        </Link>
        <Link
          href="/posts"
          className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          ყველა სტატია
        </Link>
      </div>
    </section>
  );
}
