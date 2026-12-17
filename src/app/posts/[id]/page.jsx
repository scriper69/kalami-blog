import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import PostEngagement from "@/components/PostEngagement";
import LocalPostViewer from "@/components/LocalPostViewer";
import {
  fetchAuthorsSafe,
  fetchPostById,
  fetchPostCommentsSafe,
} from "@/lib/postsApi";

export const metadata = {
  title: "სტატიის დეტალები",
  description: "წაიკითხეთ სტატიის სრული ტექსტი და კომენტარები.",
};

async function PostDetailContent({ params }) {
  const { id } = await params;
  const numericId = Number(id);

  if (!Number.isInteger(numericId) || numericId <= 0) {
    notFound();
  }

  // 100-ზე მეტი ID ნიშნავს მომხმარებლის მიერ CRUD ფორმით შექმნილ ლოკალურ პოსტს
  if (numericId > 100) {
    return <LocalPostViewer postId={id} />;
  }

  const [post, { comments, error: commentsError }, { authors }] =
    await Promise.all([
      fetchPostById(id),
      fetchPostCommentsSafe(id),
      fetchAuthorsSafe(),
    ]);

  if (!post) {
    notFound();
  }

  const author = authors.find((item) => item.id === post.userId);

  return (
    <div className="space-y-10">
      <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="rounded-full bg-blue-50 px-3.5 py-1 font-semibold text-blue-700 dark:bg-blue-950/70 dark:text-blue-300">
            {post.category}
          </span>
          <span className="text-slate-500 dark:text-slate-400">
            სტატია #{post.id} • {post.readingMinutes} წუთი საკითხავი
          </span>
        </div>

        <h1 className="mt-4 text-2xl font-extrabold capitalize text-slate-900 sm:text-4xl dark:text-white">
          {post.title}
        </h1>

        <div className="mt-4 flex flex-wrap items-center gap-4 border-b border-slate-100 pb-5 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-400">
          <span>
            ავტორი:{" "}
            <strong className="text-slate-900 dark:text-white">
              {author ? author.name : `ავტორი #${post.userId}`}
            </strong>
          </span>
          {author?.email && <span>{author.email}</span>}
        </div>

        <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-700 sm:text-lg dark:text-slate-300">
          <p>{post.body}</p>
          <p>
            ეს სტატია ჩაიტვირთა სერვერზე დინამიური მარშრუტის{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm dark:bg-slate-800">
              /posts/{post.id}
            </code>{" "}
            საშუალებით (SSR), ხოლო ქვემოთ მოცემული მოწონებისა და კომენტარების სექცია მუშაობს კლიენტის მხარეს (CSR).
          </p>
        </div>
      </article>

      <PostEngagement
        postId={post.id}
        initialComments={comments}
        commentsError={commentsError}
      />
    </div>
  );
}

function PostDetailSkeleton() {
  return (
    <div className="space-y-6" aria-label="სტატია იტვირთება">
      <div className="h-72 animate-pulse rounded-3xl bg-slate-200 dark:bg-slate-800" />
      <div className="h-48 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
    </div>
  );
}

export default function SinglePostPage({ params }) {
  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-10 sm:px-6 sm:py-12">
      <nav aria-label="უკან დაბრუნება">
        <Link
          href="/posts"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:underline dark:text-blue-400"
        >
          ← ყველა სტატიაზე დაბრუნება
        </Link>
      </nav>

      <Suspense fallback={<PostDetailSkeleton />}>
        <PostDetailContent params={params} />
      </Suspense>
    </div>
  );
}
