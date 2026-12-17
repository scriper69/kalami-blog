"use client";

import { useEffect, useState } from "react";
import { createCommentRequest } from "@/lib/postsApi";

export default function PostEngagement({
  postId,
  initialComments = [],
  commentsError = null,
}) {
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(12);
  const [comments, setComments] = useState(initialComments);

  const [authorName, setAuthorName] = useState("");
  const [authorEmail, setAuthorEmail] = useState("");
  const [commentBody, setCommentBody] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);

  useEffect(() => {
    let active = true;

    async function loadLikeState() {
      try {
        const key = `kalami_like_${postId}`;
        const savedLiked = window.localStorage.getItem(key) === "true";
        if (active && savedLiked) {
          setLiked(true);
          setLikesCount(13);
        }
      } catch {
        // იგნორირება თუ localStorage მიუწვდომელია
      }
    }

    loadLikeState();
    return () => {
      active = false;
    };
  }, [postId]);

  const toggleLike = () => {
    const nextLiked = !liked;
    setLiked(nextLiked);
    setLikesCount((prev) => (nextLiked ? prev + 1 : Math.max(0, prev - 1)));
    try {
      window.localStorage.setItem(`kalami_like_${postId}`, String(nextLiked));
    } catch {
      // იგნორირება
    }
  };

  const handleAddComment = async (event) => {
    event.preventDefault();
    if (!authorName.trim() || !commentBody.trim()) {
      setStatusMessage({
        type: "error",
        text: "გთხოვთ შეავსოთ სახელი და კომენტარის ტექსტი.",
      });
      return;
    }

    setIsSending(true);
    setStatusMessage(null);

    try {
      const created = await createCommentRequest(postId, {
        name: authorName.trim(),
        email: authorEmail.trim() || "reader@kalami.blog",
        body: commentBody.trim(),
      });

      setComments((prev) => [created, ...prev]);
      setAuthorName("");
      setAuthorEmail("");
      setCommentBody("");
      setStatusMessage({
        type: "success",
        text: "თქვენი კომენტარი წარმატებით დაემატა.",
      });
    } catch (err) {
      setStatusMessage({
        type: "error",
        text: err.message || "კომენტარის გაგზავნა ვერ მოხერხდა.",
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section aria-labelledby="engagement-heading" className="space-y-8">
      {/* მოწონების პანელი */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div>
          <h2
            id="engagement-heading"
            className="text-base font-bold text-slate-900 dark:text-white"
          >
            მოგეწონათ სტატია?
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            დატოვეთ რეაქცია ან დაამატეთ კომენტარი ქვემოთ
          </p>
        </div>

        <button
          type="button"
          onClick={toggleLike}
          aria-pressed={liked}
          className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors ${
            liked
              ? "bg-rose-600 text-white shadow-sm"
              : "border border-slate-300 bg-slate-50 text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          }`}
        >
          <span aria-hidden="true">{liked ? "♥" : "♡"}</span>
          <span>{liked ? "მოწონებულია" : "მოწონება"}</span>
          <span className="rounded-full bg-black/10 px-2 py-0.5 text-xs dark:bg-white/10">
            {likesCount}
          </span>
        </button>
      </div>

      {/* კომენტარების დამატება */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
          კომენტარები ({comments.length})
        </h3>

        {commentsError && (
          <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-sm text-amber-800 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200">
            {commentsError}
          </p>
        )}

        <form onSubmit={handleAddComment} className="mt-4 space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              type="text"
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              placeholder="თქვენი სახელი *"
              required
              className="rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
            <input
              type="email"
              value={authorEmail}
              onChange={(e) => setAuthorEmail(e.target.value)}
              placeholder="ელ-ფოსტა (არასავალდებულო)"
              className="rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
          </div>
          <textarea
            rows={3}
            value={commentBody}
            onChange={(e) => setCommentBody(e.target.value)}
            placeholder="დაწერეთ კომენტარი *"
            required
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          />

          {statusMessage && (
            <p
              role="status"
              className={`text-sm font-medium ${
                statusMessage.type === "success"
                  ? "text-emerald-600 dark:text-emerald-400"
                  : "text-rose-600 dark:text-rose-400"
              }`}
            >
              {statusMessage.text}
            </p>
          )}

          <button
            type="submit"
            disabled={isSending}
            className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-60"
          >
            {isSending ? "იგზავნება..." : "კომენტარის დამატება"}
          </button>
        </form>

        {/* კომენტარების სია */}
        {comments.length === 0 ? (
          <p className="mt-6 rounded-xl bg-slate-50 p-4 text-sm text-slate-600 dark:bg-slate-950/60 dark:text-slate-400">
            ამ სტატიაზე კომენტარები ჯერ არ არის — იყავით პირველი!
          </p>
        ) : (
          <ul className="mt-6 space-y-3">
            {comments.map((comment) => (
              <li
                key={comment.id}
                className="rounded-xl border border-slate-200/80 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                    {comment.name}
                  </h4>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {comment.email}
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                  {comment.body}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
