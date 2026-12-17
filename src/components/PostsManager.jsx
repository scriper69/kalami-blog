"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  BLOG_CATEGORIES,
  createPostRequest,
  deletePostRequest,
  fetchPostsSafe,
  updatePostRequest,
} from "@/lib/postsApi";

const STORAGE_KEY = "kalami_blog_crud_state_v1";

function loadSavedState() {
  if (typeof window === "undefined") {
    return { created: [], updated: {}, deletedIds: [] };
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { created: [], updated: {}, deletedIds: [] };
    const parsed = JSON.parse(raw);
    return {
      created: Array.isArray(parsed.created) ? parsed.created : [],
      updated: parsed.updated && typeof parsed.updated === "object" ? parsed.updated : {},
      deletedIds: Array.isArray(parsed.deletedIds) ? parsed.deletedIds : [],
    };
  } catch {
    return { created: [], updated: {}, deletedIds: [] };
  }
}

function saveCrudState(state) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
  }
}

function mergePostsWithLocal(basePosts, saved) {
  const deletedSet = new Set(saved.deletedIds.map(String));
  const mergedBase = basePosts
    .filter((post) => !deletedSet.has(String(post.id)))
    .map((post) => saved.updated[String(post.id)] || post);

  const createdFiltered = saved.created
    .filter((post) => !deletedSet.has(String(post.id)))
    .map((post) => saved.updated[String(post.id)] || post);

  return [...createdFiltered, ...mergedBase];
}

export default function PostsManager({
  initialPosts = [],
  initialAuthors = [],
  initialError = null,
}) {
  const [posts, setPosts] = useState(initialPosts);
  const [apiError, setApiError] = useState(initialError);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ყველა");

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingPostId, setEditingPostId] = useState(null);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [category, setCategory] = useState(BLOG_CATEGORIES[0]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    let active = true;

    async function hydratePosts() {
      const saved = loadSavedState();
      if (initialPosts.length > 0) {
        if (active) {
          setPosts(mergePostsWithLocal(initialPosts, saved));
        }
        return;
      }

      const { posts: clientPosts, error } = await fetchPostsSafe(18);
      if (!active) return;

      if (error) {
        setApiError(error);
        setPosts(mergePostsWithLocal([], saved));
      } else {
        setApiError(null);
        setPosts(mergePostsWithLocal(clientPosts, saved));
      }
    }

    hydratePosts();
    return () => {
      active = false;
    };
  }, [initialPosts]);

  const authorMap = useMemo(() => {
    const map = {};
    initialAuthors.forEach((author) => {
      map[author.id] = author.name;
    });
    return map;
  }, [initialAuthors]);

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory =
        selectedCategory === "ყველა" || post.category === selectedCategory;
      const matchesQuery =
        !query ||
        post.title.toLowerCase().includes(query) ||
        post.body.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [posts, searchQuery, selectedCategory]);

  const openCreateForm = () => {
    setEditingPostId(null);
    setTitle("");
    setBody("");
    setCategory(BLOG_CATEGORIES[0]);
    setIsFormOpen(true);
    setFeedback(null);
  };

  const openEditForm = (post) => {
    setEditingPostId(post.id);
    setTitle(post.title);
    setBody(post.body);
    setCategory(post.category || BLOG_CATEGORIES[0]);
    setIsFormOpen(true);
    setFeedback(null);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingPostId(null);
    setTitle("");
    setBody("");
  };

  const handleRefreshFromApi = async () => {
    setIsRefreshing(true);
    setFeedback(null);
    const { posts: freshPosts, error } = await fetchPostsSafe(18);
    setIsRefreshing(false);

    if (error) {
      setApiError(error);
      setFeedback({ type: "error", text: error });
      return;
    }

    const saved = loadSavedState();
    setApiError(null);
    setPosts(mergePostsWithLocal(freshPosts, saved));
    setFeedback({
      type: "success",
      text: "სტატიების სია განახლდა.",
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const trimmedTitle = title.trim();
    const trimmedBody = body.trim();

    if (trimmedTitle.length < 3 || trimmedBody.length < 10) {
      setFeedback({
        type: "error",
        text: "გთხოვთ შეიყვანოთ მინიმუმ 3 სიმბოლო სათაურში და 10 სიმბოლო ტექსტში.",
      });
      return;
    }

    setIsSubmitting(true);
    setFeedback(null);

    try {
      const saved = loadSavedState();

      if (editingPostId !== null) {
        const updatedPost = await updatePostRequest(editingPostId, {
          title: trimmedTitle,
          body: trimmedBody,
          category,
          userId: 1,
        });

        saved.updated[String(editingPostId)] = updatedPost;
        saveCrudState(saved);

        setPosts((prev) =>
          prev.map((item) =>
            String(item.id) === String(editingPostId) ? updatedPost : item
          )
        );
        setFeedback({
          type: "success",
          text: `სტატია #${editingPostId} წარმატებით განახლდა.`,
        });
      } else {
        const uniqueLocalId = Date.now();
        const created = await createPostRequest({
          title: trimmedTitle,
          body: trimmedBody,
          category,
          userId: 1,
        });

        const postWithUniqueId = {
          ...created,
          id: saved.created.some((p) => p.id === created.id)
            ? uniqueLocalId
            : created.id,
        };

        saved.created = [postWithUniqueId, ...saved.created];
        saveCrudState(saved);

        setPosts((prev) => [postWithUniqueId, ...prev]);
        setFeedback({
          type: "success",
          text: "ახალი სტატია წარმატებით გამოქვეყნდა.",
        });
      }

      closeForm();
    } catch (err) {
      setFeedback({
        type: "error",
        text: err.message || "ოპერაციის შესრულებისას დაფიქსირდა შეცდომა.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (postId) => {
    setDeletingId(postId);
    setFeedback(null);

    try {
      await deletePostRequest(postId);
      const saved = loadSavedState();
      if (!saved.deletedIds.includes(String(postId))) {
        saved.deletedIds.push(String(postId));
      }
      saved.created = saved.created.filter(
        (item) => String(item.id) !== String(postId)
      );
      delete saved.updated[String(postId)];
      saveCrudState(saved);

      setPosts((prev) =>
        prev.filter((item) => String(item.id) !== String(postId))
      );
      setFeedback({
        type: "success",
        text: `სტატია #${postId} წაიშალა.`,
      });
    } catch (err) {
      setFeedback({
        type: "error",
        text: err.message || "სტატიის წაშლა ვერ მოხერხდა.",
      });
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <section className="rounded-md border border-stone-200 bg-white p-4 dark:border-stone-800 dark:bg-[#1c1a17]">
        <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
          <div className="flex flex-1 flex-col gap-3 sm:flex-row">
            <label className="relative flex-1">
              <span className="sr-only">სტატიების ძიება</span>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ძიება სათაურით ან ტექსტით..."
                className="w-full rounded-md border border-stone-300 bg-[#f7f5f0] px-3.5 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:border-stone-500 focus:bg-white focus:outline-none dark:border-stone-700 dark:bg-[#141311] dark:text-stone-100"
              />
            </label>

            <label className="sm:w-44">
              <span className="sr-only">კატეგორიის ფილტრი</span>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full rounded-md border border-stone-300 bg-[#f7f5f0] px-3 py-2 text-sm text-stone-900 focus:border-stone-500 focus:bg-white focus:outline-none dark:border-stone-700 dark:bg-[#141311] dark:text-stone-100"
              >
                <option value="ყველა">ყველა კატეგორია</option>
                {BLOG_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleRefreshFromApi}
              disabled={isRefreshing}
              className="rounded-md border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-100 disabled:opacity-60 dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-800"
            >
              {isRefreshing ? "იტვირთება..." : "განახლება"}
            </button>

            <button
              type="button"
              onClick={openCreateForm}
              className="rounded-md bg-stone-900 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-700 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-orange-500 dark:hover:text-white"
            >
              + ახალი სტატია
            </button>
          </div>
        </div>

        {apiError && (
          <div
            role="alert"
            className="mt-3 rounded-md border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-sm text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200"
          >
            {apiError} შეგიძლიათ შექმნათ ახალი სტატია ლოკალურად ან სცადოთ განახლება.
          </div>
        )}

        {feedback && (
          <div
            role="status"
            className={`mt-3 rounded-md border px-3.5 py-2.5 text-sm font-medium ${
              feedback.type === "success"
                ? "border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-200"
                : "border-rose-300 bg-rose-50 text-rose-800 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-200"
            }`}
          >
            {feedback.text}
          </div>
        )}
      </section>

      {isFormOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/60 p-4"
          onClick={closeForm}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="crud-form-heading"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-md border border-stone-300 bg-white p-6 shadow-xl dark:border-stone-700 dark:bg-[#1c1a17]"
          >
            <div className="flex items-center justify-between gap-4 border-b border-stone-200 pb-3 dark:border-stone-800">
              <h2
                id="crud-form-heading"
                className="text-lg font-bold text-stone-900 dark:text-stone-100"
              >
                {editingPostId !== null
                  ? `სტატია #${editingPostId}-ის რედაქტირება`
                  : "ახალი სტატია"}
              </h2>
              <button
                type="button"
                onClick={closeForm}
                className="text-sm text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-200"
              >
                გაუქმება
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="post-title"
                    className="block text-sm font-medium text-stone-700 dark:text-stone-300"
                  >
                    სათაური
                  </label>
                  <input
                    id="post-title"
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="სტატიის სათაური..."
                    className="mt-1 w-full rounded-md border border-stone-300 bg-[#f7f5f0] px-3.5 py-2 text-sm text-stone-900 focus:border-stone-500 focus:bg-white focus:outline-none dark:border-stone-700 dark:bg-[#141311] dark:text-stone-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="post-category"
                    className="block text-sm font-medium text-stone-700 dark:text-stone-300"
                  >
                    კატეგორია
                  </label>
                  <select
                    id="post-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="mt-1 w-full rounded-md border border-stone-300 bg-[#f7f5f0] px-3 py-2 text-sm text-stone-900 focus:border-stone-500 focus:bg-white focus:outline-none dark:border-stone-700 dark:bg-[#141311] dark:text-stone-100"
                  >
                    {BLOG_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="post-body"
                  className="block text-sm font-medium text-stone-700 dark:text-stone-300"
                >
                  ტექსტი
                </label>
                <textarea
                  id="post-body"
                  rows={5}
                  required
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  placeholder="დაწერეთ სტატიის შინაარსი..."
                  className="mt-1 w-full rounded-md border border-stone-300 bg-[#f7f5f0] px-3.5 py-2 text-sm text-stone-900 focus:border-stone-500 focus:bg-white focus:outline-none dark:border-stone-700 dark:bg-[#141311] dark:text-stone-100"
                />
              </div>

              <div className="flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={closeForm}
                  className="rounded-md border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-stone-800"
                >
                  დახურვა
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="rounded-md bg-stone-900 px-5 py-2 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-60 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-orange-500 dark:hover:text-white"
                >
                  {isSubmitting
                    ? "ინახება..."
                    : editingPostId !== null
                    ? "შენახვა"
                    : "გამოქვეყნება"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}

      <div className="flex items-center justify-between text-sm text-stone-600 dark:text-stone-400">
        <p>
          სულ <strong className="text-stone-900 dark:text-stone-100">{filteredPosts.length}</strong>{" "}
          სტატია
        </p>
        {(searchQuery || selectedCategory !== "ყველა") && (
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("ყველა");
            }}
            className="font-medium text-orange-700 hover:underline dark:text-orange-400"
          >
            ფილტრის გასუფთავება
          </button>
        )}
      </div>

      {filteredPosts.length === 0 ? (
        <div className="rounded-md border border-dashed border-stone-300 bg-white p-10 text-center dark:border-stone-700 dark:bg-[#1c1a17]">
          <h3 className="text-base font-semibold text-stone-900 dark:text-stone-100">
            სტატიები ვერ მოიძებნა
          </h3>
          <p className="mt-1.5 text-sm text-stone-600 dark:text-stone-400">
            სცადეთ სხვა საძიებო სიტყვა ან დაამატეთ ახალი სტატია.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map((post) => {
            const authorName = authorMap[post.userId] || "ავტორი";
            const isDeleting = deletingId === post.id;

            return (
              <article
                key={post.id}
                className="flex flex-col justify-between rounded-md border border-stone-200 bg-white p-5 transition-colors hover:border-stone-400 dark:border-stone-800 dark:bg-[#1c1a17] dark:hover:border-stone-600"
              >
                <div>
                  <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
                    <span className="text-orange-700 dark:text-orange-400">
                      {post.category || "ბლოგი"}
                    </span>{" "}
                    · #{post.id} · {post.readingMinutes || 2} წთ
                  </p>

                  <h3 className="mt-2 line-clamp-2 text-base font-bold capitalize text-stone-900 dark:text-stone-100">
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

                <div className="mt-4 space-y-3 border-t border-stone-100 pt-3 dark:border-stone-800">
                  <div className="flex items-center justify-between text-xs text-stone-500 dark:text-stone-400">
                    <span>{authorName}</span>
                    <Link
                      href={`/posts/${post.id}`}
                      className="font-semibold text-stone-900 hover:text-orange-700 dark:text-stone-200 dark:hover:text-orange-400"
                    >
                      წაკითხვა →
                    </Link>
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => openEditForm(post)}
                      className="flex-1 rounded border border-stone-300 px-2.5 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-800"
                    >
                      რედაქტირება
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(post.id)}
                      disabled={isDeleting}
                      className="flex-1 rounded border border-rose-200 px-2.5 py-1.5 text-xs font-medium text-rose-700 hover:bg-rose-50 disabled:opacity-60 dark:border-rose-900/50 dark:text-rose-400 dark:hover:bg-rose-950/40"
                    >
                      {isDeleting ? "იშლება..." : "წაშლა"}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
