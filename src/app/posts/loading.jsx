export default function PostsLoading() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-10 sm:px-6 sm:py-12">
      <div className="space-y-3 border-b border-stone-300 pb-6 dark:border-stone-800">
        <div className="h-9 w-48 animate-pulse rounded-md bg-stone-200 dark:bg-stone-800" />
        <div className="h-4 w-80 animate-pulse rounded-md bg-stone-200 dark:bg-stone-800" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div
            key={item}
            className="h-56 animate-pulse rounded-md border border-stone-200 bg-stone-200/60 dark:border-stone-800 dark:bg-stone-800/60"
          />
        ))}
      </div>
    </div>
  );
}
