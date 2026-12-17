import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[65vh] max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
      <p className="text-6xl font-extrabold text-orange-700 dark:text-orange-500">
        404
      </p>
      <h1 className="mt-4 text-2xl font-extrabold text-stone-900 sm:text-3xl dark:text-stone-100">
        გვერდი ვერ მოიძებნა
      </h1>
      <p className="mt-3 text-sm text-stone-600 sm:text-base dark:text-stone-400">
        სამწუხაროდ, მოთხოვნილი მისამართი ან სტატია არ არსებობს ან გადატანილია სხვა ბმულზე.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-md bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-700 dark:bg-stone-100 dark:text-stone-900"
        >
          მთავარი გვერდი
        </Link>
        <Link
          href="/posts"
          className="rounded-md border border-stone-300 px-5 py-2.5 text-sm font-medium text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-800"
        >
          ყველა სტატია
        </Link>
      </div>
    </section>
  );
}
