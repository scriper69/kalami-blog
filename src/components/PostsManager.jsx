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
    // localStorage შეიძლება დაბლოკილი იყოს კონფიდენციალურობის რეჟიმში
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

      // თუ სერვერზე მონაცემები ვერ ჩაიტვირთა, ვცდილობთ ბრაუზერიდან წამოღებას (CSR)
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
    window.scrollTo({ top: 0, behavior: "smooth" });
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
      text: "სტატიების სია წარმატებით განახლდა API-დან.",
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
          text: `სტატია #${editingPostId} წარმატებით განახლდა (PUT მოთხოვნა გაიგზავნა).`,
        });
      } else {
        const uniqueLocalId = Date.now();
        const created = await createPostRequest({
          title: trimmedTitle,
          body: trimmedBody,
          category,
          userId: 1,
        });

        // უნიკალური ID იმისთვის, რომ რამდენიმე ახალი პოსტი ერთმანეთს არ დაემთხვეს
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
          text: "ახალი სტატია წარმატებით შეიქმნა და დაემატა სიაში (POST მოთხოვნა გაიგზავნა).",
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
        text: `სტატია #${postId} წაიშალა (DELETE მოთხოვნა გაიგზავნა).`,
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
    <div className="space-y-8">
      {/* მართვის პანელი */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="flex flex-1 flex-col gap-3 sm:flex-row">
            <label className="relative flex-1">
              <span className="sr-only">სტატიების ძიება</span>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="მოძებნეთ სათაურით ან ტექსტით..."
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </label>

            <label className="sm:w-48">
              <span className="sr-only">კატეგორიის ფილტრი</span>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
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

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={handleRefreshFromApi}
              disabled={isRefreshing}
              className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              {isRefreshing ? "იტვირთება..." : "განახლება API-დან"}
            </button>

            <button
              type="button"
              onClick={isFormOpen && editingPostId === null ? closeForm : openCreateForm}
              className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
            >
              {isFormOpen && editingPostId === null
                ? "ფორმის დახურვა"
                : "+ ახალი სტატია"}
            </button>
          </div>
        </div>

        {/* შეტყობინებები (Conditional Rendering) */}
        {apiError && (
          <div
            role="alert"
            className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200"
          >
            {apiError} შეგიძლიათ შექმნათ ახალი სტატია ლოკალურად ან სცადოთ განახლება.
          </div>
        )}

        {feedback && (
          <div
            role="status"
            className={`mt-4 rounded-xl border px-4 py-3 text-sm font-medium ${
              feedback.type === "success"
                ? "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-200"
                : "border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-200"
            }`}
          >
            {feedback.text}
          </div>
        )}
      </section>

      {/* Create / Edit ფორმა (Conditional Rendering) */}
      {isFormOpen && (
        <section
          aria-labelledby="crud-form-heading"
          className="rounded-2xl border border-blue-200 bg-white p-6 shadow-md dark:border-blue-900/50 dark:bg-slate-900"
        >
          <div className="flex items-center justify-between gap-4">
            <h2
              id="crud-form-heading"
              className="text-xl font-bold text-slate-900 dark:text-white"
            >
              {editingPostId !== null
                ? `სტატია #${editingPostId}-ის რედაქტირება`
                : "ახალი სტატიის შექმნა"}
            </h2>
            <button
              type="button"
              onClick={closeForm}
              className="text-sm font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
            >
              გაუქმება
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <label
                  htmlFor="post-title"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  სტატიის სათაური
                </label>
                <input
                  id="post-title"
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="მაგ: როგორ ავაწყოთ სწრაფი აპლიკაცია Next.js-ით"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>

              <div>
                <label
                  htmlFor="post-category"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  კატეგორია
                </label>
                <select
                  id="post-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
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
                className="block text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                სტატიის ტექსტი
              </label>
              <textarea
                id="post-body"
                rows={4}
                required
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="დაწერეთ სტატიის ძირითადი შინაარსი..."
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={closeForm}
                className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                დახურვა
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-60"
              >
                {isSubmitting
                  ? "იგზავნება..."
                  : editingPostId !== null
                  ? "ცვლილებების შენახვა"
                  : "გამოქვეყნება"}
              </button>
            </div>
          </form>
        </section>
      )}

      {/* შედეგების რაოდენობა */}
      <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-400">
        <p>
          ნაჩვენებია <strong className="text-slate-900 dark:text-white">{filteredPosts.length}</strong>{" "}
          სტატია (სულ {posts.length})
        </p>
        {(searchQuery || selectedCategory !== "ყველა") && (
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("ყველა");
            }}
            className="font-medium text-blue-600 hover:underline dark:text-blue-400"
          >
            ფილტრის გასუფთავება
          </button>
        )}
      </div>

      {/* სტატიების სია (.map და Conditional Rendering) */}
      {filteredPosts.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center dark:border-slate-700 dark:bg-slate-900">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
            სტატიები ვერ მოიძებნა
          </h3>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            სცადეთ სხვა საძიებო სიტყვა ან შექმენით ახალი სტატია ღილაკით „+ ახალი სტატია“.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map((post) => {
            const authorName = authorMap[post.userId] || "ბლოგის ავტორი";
            const isDeleting = deletingId === post.id;

            return (
              <article
                key={post.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="rounded-full bg-blue-50 px-3 py-1 font-semibold text-blue-700 dark:bg-blue-950/70 dark:text-blue-300">
                      {post.category || "ბლოგი"}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400">
                      #{post.id} • {post.readingMinutes || 2} წთ
                    </span>
                  </div>

                  <h3 className="mt-4 line-clamp-2 text-lg font-bold capitalize text-slate-900 dark:text-white">
                    <Link
                      href={`/posts/${post.id}`}
                      className="hover:text-blue-600 dark:hover:text-blue-400"
                    >
                      {post.title}
                    </Link>
                  </h3>

                  <p className="mt-2.5 line-clamp-3 text-sm text-slate-600 dark:text-slate-400">
                    {post.body}
                  </p>
                </div>

                <div className="mt-5 space-y-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span>ავტორი: {authorName}</span>
                    <Link
                      href={`/posts/${post.id}`}
                      className="font-semibold text-blue-600 hover:underline dark:text-blue-400"
                    >
                      წაკითხვა →
                    </Link>
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => openEditForm(post)}
                      className="flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                    >
                      რედაქტირება
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(post.id)}
                      disabled={isDeleting}
                      className="flex-1 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-100 disabled:opacity-60 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-300 dark:hover:bg-rose-950/70"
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
