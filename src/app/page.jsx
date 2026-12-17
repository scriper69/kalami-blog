import { Suspense } from "react";
import Link from "next/link";
import HomeTopicExplorer from "@/components/HomeTopicExplorer";
import { fetchPostsSafe } from "@/lib/postsApi";

async function FeaturedPostsSection() {
  const { posts, error } = await fetchPostsSafe(6);

  if (error || posts.length === 0) {
    return (
      <div
        role="status"
        className="rounded-md border border-amber-300 bg-amber-50 p-5 text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200"
      >
        <p className="font-semibold">
          სერვერიდან სტატიების წამოღება დროებით ვერ მოხერხდა
        </p>
        <p className="mt-1 text-sm">
          {error || "სტატიების სია ცარიელია."} შეგიძლიათ გადახვიდეთ სტატიების გვერდზე და დაამატოთ ახალი ჩანაწერი.
        </p>
        <Link
          href="/posts"
          className="mt-3 inline-block text-sm font-semibold underline"
        >
          სტატიების გვერდზე გადასვლა
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {posts.map((post) => (
        <article
          key={post.id}
          className="flex flex-col justify-between rounded-md border border-stone-200 bg-white p-5 transition-colors hover:border-stone-400 dark:border-stone-800 dark:bg-[#1c1a17] dark:hover:border-stone-600"
        >
          <div>
            <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
              <span className="text-orange-700 dark:text-orange-400">
                {post.category}
              </span>{" "}
              · {post.readingMinutes} წთ საკითხავი
            </p>

            <h3 className="mt-2 line-clamp-2 text-lg font-bold capitalize text-stone-900 dark:text-stone-100">
              <Link
                href={`/posts/${post.id}`}
                className="hover:text-orange-700 dark:hover:text-orange-400"
              >
                {post.title}
              </Link>
            </h3>

            <p className="mt-2 line-clamp-3 text-sm text-stone-600 dark:text-stone-400">
              {post.body}
            </p>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-3 text-xs dark:border-stone-800">
            <span className="text-stone-500 dark:text-stone-400">
              ჩანაწერი #{post.id}
            </span>
            <Link
              href={`/posts/${post.id}`}
              className="font-semibold text-stone-900 hover:text-orange-700 dark:text-stone-200 dark:hover:text-orange-400"
            >
              წაკითხვა →
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

function FeaturedPostsFallback() {
  return (
    <div className="grid gap-5 sm:grid-cols-2" aria-label="იტვირთება">
      {[1, 2, 3, 4].map((item) => (
        <div
          key={item}
          className="h-44 animate-pulse rounded-md border border-stone-200 bg-stone-200/60 dark:border-stone-800 dark:bg-stone-800/60"
        />
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl space-y-12 px-4 py-10 sm:px-6 sm:py-12">
      <section className="border-b border-stone-300 pb-8 dark:border-stone-800">
        <h1 className="max-w-2xl text-3xl leading-tight font-extrabold tracking-tight text-stone-900 sm:text-4xl dark:text-stone-100">
          ჩანაწერები ვებ-დეველოპმენტზე, დიზაინსა და იდეებზე
        </h1>
        <p className="mt-3 max-w-2xl text-base text-stone-600 dark:text-stone-400">
          „კალამი“ არის პერსონალური ბლოგი, სადაც ქვეყნდება სტატიები თანამედროვე ვებ-ტექნოლოგიებისა და ინტერფეისების შესახებ. შეგიძლიათ წაიკითხოთ არსებული პოსტები ან დაამატოთ საკუთარი.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/posts"
            className="rounded-md bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-700 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-orange-500 dark:hover:text-white"
          >
            სტატიების ნახვა
          </Link>
          <Link
            href="/about"
            className="rounded-md border border-stone-300 px-5 py-2.5 text-sm font-medium text-stone-800 transition-colors hover:bg-stone-200/60 dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-800"
          >
            ბლოგის შესახებ
          </Link>
        </div>
      </section>

      <section aria-labelledby="featured-posts-heading" className="space-y-5">
        <div className="flex items-baseline justify-between gap-4">
          <h2
            id="featured-posts-heading"
            className="text-xl font-bold text-stone-900 sm:text-2xl dark:text-stone-100"
          >
            ბოლო სტატიები
          </h2>
          <Link
            href="/posts"
            className="text-sm font-semibold text-orange-700 hover:underline dark:text-orange-400"
          >
            ყველა სტატია →
          </Link>
        </div>

        <Suspense fallback={<FeaturedPostsFallback />}>
          <FeaturedPostsSection />
        </Suspense>
      </section>

      <HomeTopicExplorer />
    </div>
  );
}
