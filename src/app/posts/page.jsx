import { Suspense } from "react";
import PostsManager from "@/components/PostsManager";
import { fetchAuthorsSafe, fetchPostsSafe } from "@/lib/postsApi";

export const metadata = {
  title: "სტატიები",
  description: "წაიკითხეთ, მოძებნეთ, შექმენით, შეცვალეთ და წაშალეთ ბლოგის სტატიები.",
};

async function PostsContent() {
  const [{ posts, error: postsError }, { authors }] = await Promise.all([
    fetchPostsSafe(18),
    fetchAuthorsSafe(),
  ]);

  return (
    <PostsManager
      initialPosts={posts}
      initialAuthors={authors}
      initialError={postsError}
    />
  );
}

function PostsSkeleton() {
  return (
    <div className="space-y-6" aria-label="სტატიები იტვირთება">
      <div className="h-20 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div
            key={item}
            className="h-64 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800"
          />
        ))}
      </div>
    </div>
  );
}

export default function PostsPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6 sm:py-12">
      <section className="space-y-2">
        <span className="inline-block rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-950/70 dark:text-blue-300">
          სტატიების კატალოგი და CRUD
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          ბლოგის სტატიები
        </h1>
        <p className="max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-400">
          საწყისი მონაცემები იტვირთება სერვერზე (SSR), ხოლო ძიება, ფილტრაცია, ახალი სტატიის შექმნა, რედაქტირება და წაშლა მუშაობს ინტერაქტიულად ბრაუზერში (CSR + REST API).
        </p>
      </section>

      <Suspense fallback={<PostsSkeleton />}>
        <PostsContent />
      </Suspense>
    </div>
  );
}
