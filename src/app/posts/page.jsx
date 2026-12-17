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
      <div className="h-14 animate-pulse rounded-md bg-stone-200 dark:bg-stone-800" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div
            key={item}
            className="h-56 animate-pulse rounded-md bg-stone-200 dark:bg-stone-800"
          />
        ))}
      </div>
    </div>
  );
}

export default function PostsPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-10 sm:px-6 sm:py-12">
      <section className="border-b border-stone-300 pb-6 dark:border-stone-800">
        <h1 className="text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl dark:text-stone-100">
          სტატიები
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-stone-600 sm:text-base dark:text-stone-400">
          მოძებნეთ სასურველი სტატია კატეგორიის მიხედვით, დაამატეთ ახალი ჩანაწერი ან განაახლეთ არსებული პუბლიკაციები.
        </p>
      </section>

      <Suspense fallback={<PostsSkeleton />}>
        <PostsContent />
      </Suspense>
    </div>
  );
}
