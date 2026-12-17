import { Suspense } from "react";
import Link from "next/link";
import HomeTopicExplorer from "@/components/HomeTopicExplorer";
import { fetchPostsSafe } from "@/lib/postsApi";

const BLOG_STATS = [
  { label: "სტატიების არქივი", value: "100+" },
  { label: "მუშაობის რეჟიმი", value: "SSR & CSR" },
  { label: "CRUD ფუნქციონალი", value: "სრული" },
  { label: "რესპონსიული დიზაინი", value: "100%" },
];

async function FeaturedPostsSection() {
  const { posts, error } = await fetchPostsSafe(6);

  if (error || posts.length === 0) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200"
      >
        <h3 className="text-lg font-semibold">
          სერვერიდან სტატიების წამოღება დროებით ვერ მოხერხდა
        </h3>
        <p className="mt-1 text-sm opacity-90">
          {error || "სტატიების სია ცარიელია."} შეგიძლიათ გადახვიდეთ სტატიების გვერდზე და სცადოთ ხელახლა ან შექმნათ ახალი პოსტი ლოკალურად.
        </p>
        <Link
          href="/posts"
          className="mt-4 inline-flex rounded-lg bg-amber-600 px-4 py-2 text-sm font-medium text-white hover:bg-amber-700"
        >
          სტატიების მართვაზე გადასვლა
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <article
          key={post.id}
          className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
        >
          <div>
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="rounded-full bg-blue-50 px-3 py-1 font-semibold text-blue-700 dark:bg-blue-950/70 dark:text-blue-300">
                {post.category}
              </span>
              <span className="text-slate-500 dark:text-slate-400">
                {post.readingMinutes} წთ საკითხავი
              </span>
            </div>

            <h3 className="mt-4 line-clamp-2 text-lg font-bold capitalize text-slate-900 dark:text-white">
              {post.title}
            </h3>

            <p className="mt-2.5 line-clamp-3 text-sm text-slate-600 dark:text-slate-400">
              {post.body}
            </p>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
            <span className="text-xs text-slate-500 dark:text-slate-400">
              სტატია #{post.id}
            </span>
            <Link
              href={`/posts/${post.id}`}
              className="text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
            >
              სრულად ნახვა →
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

function FeaturedPostsFallback() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-label="იტვირთება">
      {[1, 2, 3].map((item) => (
        <div
          key={item}
          className="h-56 animate-pulse rounded-2xl border border-slate-200 bg-slate-100 p-6 dark:border-slate-800 dark:bg-slate-900"
        />
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl space-y-14 px-4 py-10 sm:px-6 sm:py-14">
      {/* Hero სექცია */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 px-6 py-12 text-white shadow-lg sm:px-12 sm:py-16">
        <div className="max-w-2xl">
          <span className="inline-flex items-center rounded-full border border-blue-400/30 bg-blue-500/20 px-3.5 py-1 text-xs font-medium text-blue-200">
            პერსონალური ტექ-ბლოგი • Next.js App Router
          </span>
          <h1 className="mt-5 text-3xl leading-tight font-extrabold tracking-tight sm:text-5xl">
            იდეები, კოდი და ისტორიები თანამედროვე ვებზე
          </h1>
          <p className="mt-4 text-base text-slate-300 sm:text-lg">
            „კალამი.ბლოგი“ არის სივრცე, სადაც თავმოყრილია სტატიები, ტექნიკური ჩანაწერები და ინტერაქტიული პოსტების მართვის სისტემა სრული CRUD შესაძლებლობებით.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/posts"
              className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-500"
            >
              სტატიების ნახვა და მართვა
            </Link>
            <Link
              href="/about"
              className="rounded-xl border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-white/20"
            >
              პროექტის შესახებ
            </Link>
          </div>
        </div>
      </section>

      {/* სტატისტიკა */}
      <section aria-label="ბლოგის მაჩვენებლები" className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {BLOG_STATS.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <p className="text-2xl font-extrabold text-blue-600 dark:text-blue-400">
              {stat.value}
            </p>
            <p className="mt-1 text-xs font-medium text-slate-600 sm:text-sm dark:text-slate-400">
              {stat.label}
            </p>
          </div>
        ))}
      </section>

      {/* სერვერზე წამოღებული რჩეული სტატიები (SSR) */}
      <section aria-labelledby="featured-posts-heading" className="space-y-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold tracking-wider text-blue-600 uppercase dark:text-blue-400">
              სერვერული რენდერინგი (SSR)
            </span>
            <h2
              id="featured-posts-heading"
              className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white"
            >
              უახლესი სტატიები
            </h2>
          </div>
          <Link
            href="/posts"
            className="text-sm font-semibold text-blue-600 hover:underline dark:text-blue-400"
          >
            ყველა სტატია და CRUD მართვა →
          </Link>
        </div>

        <Suspense fallback={<FeaturedPostsFallback />}>
          <FeaturedPostsSection />
        </Suspense>
      </section>

      {/* კლიენტის ინტერაქტიული სექცია (CSR) */}
      <HomeTopicExplorer />
    </div>
  );
}
