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
  title: "სტატია",
  description: "წაიკითხეთ სტატიის სრული ტექსტი და კომენტარები.",
};

async function PostDetailContent({ params }) {
  const { id } = await params;
  const numericId = Number(id);

  if (!Number.isInteger(numericId) || numericId <= 0) {
    notFound();
  }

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
    <div className="space-y-8">
      <article className="rounded-md border border-stone-200 bg-white p-6 sm:p-10 dark:border-stone-800 dark:bg-[#1c1a17]">
        <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
          <span className="text-orange-700 dark:text-orange-400">
            {post.category}
          </span>{" "}
          · სტატია #{post.id} · {post.readingMinutes} წუთი საკითხავი
        </p>

        <h1 className="mt-3 text-2xl font-extrabold capitalize text-stone-900 sm:text-4xl dark:text-stone-100">
          {post.title}
        </h1>

        <div className="mt-4 flex flex-wrap items-center gap-4 border-b border-stone-200 pb-4 text-sm text-stone-600 dark:border-stone-800 dark:text-stone-400">
          <span>
            ავტორი:{" "}
            <strong className="text-stone-900 dark:text-stone-100">
              {author ? author.name : `ავტორი #${post.userId}`}
            </strong>
          </span>
          {author?.email && <span>{author.email}</span>}
        </div>

        <div className="mt-6 space-y-4 text-base leading-relaxed text-stone-700 sm:text-lg dark:text-stone-300">
          <p>{post.body}</p>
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
      <div className="h-64 animate-pulse rounded-md bg-stone-200 dark:bg-stone-800" />
      <div className="h-44 animate-pulse rounded-md bg-stone-200 dark:bg-stone-800" />
    </div>
  );
}

export default function SinglePostPage({ params }) {
  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-10 sm:px-6 sm:py-12">
      <nav aria-label="უკან დაბრუნება">
        <Link
          href="/posts"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-600 hover:text-orange-700 dark:text-stone-400 dark:hover:text-orange-400"
        >
          ← ყველა სტატია
        </Link>
      </nav>

      <Suspense fallback={<PostDetailSkeleton />}>
        <PostDetailContent params={params} />
      </Suspense>
    </div>
  );
}
