"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import PostEngagement from "@/components/PostEngagement";

const STORAGE_KEY = "kalami_blog_crud_state_v1";

export default function LocalPostViewer({ postId }) {
  const [post, setPost] = useState(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    let active = true;

    async function findLocalPost() {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          const created = Array.isArray(parsed.created) ? parsed.created : [];
          const updated =
            parsed.updated && typeof parsed.updated === "object"
              ? parsed.updated
              : {};
          const found =
            updated[String(postId)] ||
            created.find((item) => String(item.id) === String(postId)) ||
            null;
          if (active) {
            setPost(found);
          }
        }
      } catch {
      } finally {
        if (active) {
          setChecked(true);
        }
      }
    }

    findLocalPost();
    return () => {
      active = false;
    };
  }, [postId]);

  if (!checked) {
    return (
      <div className="h-64 animate-pulse rounded-md bg-stone-200 dark:bg-stone-800" />
    );
  }

  if (!post) {
    return (
      <section className="rounded-md border border-stone-200 bg-white p-8 text-center dark:border-stone-800 dark:bg-[#1c1a17]">
        <h1 className="text-2xl font-bold text-stone-900 dark:text-stone-100">
          სტატია #{postId} ვერ მოიძებნა
        </h1>
        <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">
          მოთხოვნილი ჩანაწერი არ არსებობს ან წაშლილია.
        </p>
        <Link
          href="/posts"
          className="mt-5 inline-flex rounded-md bg-stone-900 px-5 py-2 text-sm font-semibold text-white hover:bg-orange-700 dark:bg-stone-100 dark:text-stone-900"
        >
          სტატიებზე დაბრუნება
        </Link>
      </section>
    );
  }

  return (
    <div className="space-y-8">
      <article className="rounded-md border border-stone-200 bg-white p-6 sm:p-10 dark:border-stone-800 dark:bg-[#1c1a17]">
        <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
          <span className="text-orange-700 dark:text-orange-400">
            {post.category || "ბლოგი"}
          </span>{" "}
          · სტატია #{post.id}
        </p>

        <h1 className="mt-3 text-2xl font-extrabold text-stone-900 sm:text-4xl dark:text-stone-100">
          {post.title}
        </h1>

        <p className="mt-6 whitespace-pre-line text-base leading-relaxed text-stone-700 sm:text-lg dark:text-stone-300">
          {post.body}
        </p>
      </article>

      <PostEngagement postId={post.id} initialComments={[]} />
    </div>
  );
}
