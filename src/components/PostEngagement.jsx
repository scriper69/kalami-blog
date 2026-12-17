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
        text: "თქვენი კომენტარი დაემატა.",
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
    <section aria-labelledby="engagement-heading" className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-md border border-stone-200 bg-white p-4 dark:border-stone-800 dark:bg-[#1c1a17]">
        <div>
          <h2
            id="engagement-heading"
            className="text-sm font-bold text-stone-900 dark:text-stone-100"
          >
            მოგეწონათ სტატია?
          </h2>
          <p className="text-xs text-stone-500 dark:text-stone-400">
            დატოვეთ რეაქცია ან კომენტარი
          </p>
        </div>

        <button
          type="button"
          onClick={toggleLike}
          aria-pressed={liked}
          className={`inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm font-medium transition-colors ${
            liked
              ? "border-orange-700 bg-orange-700 text-white"
              : "border-stone-300 bg-[#f7f5f0] text-stone-800 hover:bg-stone-200/70 dark:border-stone-700 dark:bg-[#141311] dark:text-stone-200 dark:hover:bg-stone-800"
          }`}
        >
          <span aria-hidden="true">{liked ? "♥" : "♡"}</span>
          <span>{liked ? "მოწონებულია" : "მოწონება"}</span>
          <span className="text-xs opacity-80">({likesCount})</span>
        </button>
      </div>

      <div className="rounded-md border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-[#1c1a17]">
        <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100">
          კომენტარები ({comments.length})
        </h3>

        {commentsError && (
          <p className="mt-3 rounded-md border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-sm text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200">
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
              className="rounded-md border border-stone-300 bg-[#f7f5f0] px-3.5 py-2 text-sm text-stone-900 focus:border-stone-500 focus:bg-white focus:outline-none dark:border-stone-700 dark:bg-[#141311] dark:text-stone-100"
            />
            <input
              type="email"
              value={authorEmail}
              onChange={(e) => setAuthorEmail(e.target.value)}
              placeholder="ელ-ფოსტა (არასავალდებულო)"
              className="rounded-md border border-stone-300 bg-[#f7f5f0] px-3.5 py-2 text-sm text-stone-900 focus:border-stone-500 focus:bg-white focus:outline-none dark:border-stone-700 dark:bg-[#141311] dark:text-stone-100"
            />
          </div>
          <textarea
            rows={3}
            value={commentBody}
            onChange={(e) => setCommentBody(e.target.value)}
            placeholder="დაწერეთ კომენტარი *"
            required
            className="w-full rounded-md border border-stone-300 bg-[#f7f5f0] px-3.5 py-2 text-sm text-stone-900 focus:border-stone-500 focus:bg-white focus:outline-none dark:border-stone-700 dark:bg-[#141311] dark:text-stone-100"
          />

          {statusMessage && (
            <p
              role="status"
              className={`text-sm font-medium ${
                statusMessage.type === "success"
                  ? "text-emerald-700 dark:text-emerald-400"
                  : "text-rose-700 dark:text-rose-400"
              }`}
            >
              {statusMessage.text}
            </p>
          )}

          <button
            type="submit"
            disabled={isSending}
            className="rounded-md bg-stone-900 px-5 py-2 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-60 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-orange-500 dark:hover:text-white"
          >
            {isSending ? "იგზავნება..." : "კომენტარის დამატება"}
          </button>
        </form>

        {comments.length === 0 ? (
          <p className="mt-6 rounded-md bg-[#f7f5f0] p-4 text-sm text-stone-600 dark:bg-[#141311] dark:text-stone-400">
            ამ სტატიაზე კომენტარები ჯერ არ არის — იყავით პირველი!
          </p>
        ) : (
          <ul className="mt-6 divide-y divide-stone-200 dark:divide-stone-800">
            {comments.map((comment) => (
              <li key={comment.id} className="py-4 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                    {comment.name}
                  </h4>
                  <span className="text-xs text-stone-500 dark:text-stone-400">
                    {comment.email}
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-stone-700 dark:text-stone-300">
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
