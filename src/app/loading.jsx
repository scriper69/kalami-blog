export default function Loading() {
  return (
    <div
      className="mx-auto flex min-h-[60vh] max-w-6xl flex-col items-center justify-center px-4 py-16 text-center"
      role="status"
      aria-live="polite"
    >
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600 dark:border-slate-700 dark:border-t-blue-400" />
      <p className="mt-4 text-sm font-medium text-slate-600 dark:text-slate-400">
        გვერდი იტვირთება, გთხოვთ მოითმინოთ...
      </p>
    </div>
  );
}
