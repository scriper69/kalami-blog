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
        // იგნორირება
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
      <div className="h-64 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
    );
  }

  if (!post) {
    return (
      <section className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          სტატია #{postId} ვერ მოიძებნა
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          მოთხოვნილი ჩანაწერი არ არსებობს ან წაშლილია.
        </p>
        <Link
          href="/posts"
          className="mt-5 inline-flex rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          სტატიებზე დაბრუნება
        </Link>
      </section>
    );
  }

  return (
    <div className="space-y-10">
      <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="rounded-full bg-blue-50 px-3.5 py-1 font-semibold text-blue-700 dark:bg-blue-950/70 dark:text-blue-300">
            {post.category || "ბლოგი"}
          </span>
          <span className="text-slate-500 dark:text-slate-400">
            სტატია #{post.id} • ლოკალურად შექმნილი ჩანაწერი
          </span>
        </div>

        <h1 className="mt-4 text-2xl font-extrabold text-slate-900 sm:text-4xl dark:text-white">
          {post.title}
        </h1>

        <p className="mt-6 whitespace-pre-line text-base leading-relaxed text-slate-700 sm:text-lg dark:text-slate-300">
          {post.body}
        </p>
      </article>

      <PostEngagement postId={post.id} initialComments={[]} />
    </div>
  );
}
