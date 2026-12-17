export default function Loading() {
  return (
    <div
      className="mx-auto flex min-h-[60vh] max-w-5xl flex-col items-center justify-center px-4 py-16 text-center"
      role="status"
      aria-live="polite"
    >
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-stone-300 border-t-orange-700 dark:border-stone-700 dark:border-t-orange-500" />
      <p className="mt-4 text-sm font-medium text-stone-600 dark:text-stone-400">
        იტვირთება...
      </p>
    </div>
  );
}
