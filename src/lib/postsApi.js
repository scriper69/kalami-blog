const API_BASE_URL = "https://jsonplaceholder.typicode.com";

export const BLOG_CATEGORIES = [
  "Next.js",
  "დიზაინი",
  "JavaScript",
  "კარიერა",
];

export function enrichPost(post) {
  const numericId = Number(post.id) || 1;
  const category =
    post.category || BLOG_CATEGORIES[(numericId - 1) % BLOG_CATEGORIES.length];
  const wordCount = (post.body || "").trim().split(/\s+/).filter(Boolean).length;
  const readingMinutes = Math.max(1, Math.ceil(wordCount / 25));

  return {
    ...post,
    category,
    readingMinutes,
  };
}

export async function fetchPostsSafe(limit = 18) {
  try {
    const response = await fetch(`${API_BASE_URL}/posts`, {
      cache: "no-store",
    });

    if (!response.ok) {
      return {
        posts: [],
        error: `სერვერმა დააბრუნა შეცდომა (${response.status}).`,
      };
    }

    const rawPosts = await response.json();
    const posts = Array.isArray(rawPosts)
      ? rawPosts.slice(0, limit).map(enrichPost)
      : [];

    return { posts, error: null };
  } catch {
    return {
      posts: [],
      error: "სერვერთან დაკავშირება ვერ მოხერხდა. შეამოწმეთ ინტერნეტი ან სცადეთ მოგვიანებით.",
    };
  }
}

export async function fetchAuthorsSafe() {
  try {
    const response = await fetch(`${API_BASE_URL}/users`, {
      cache: "no-store",
    });

    if (!response.ok) {
      return { authors: [], error: `ავტორების ჩატვირთვა ვერ მოხერხდა (${response.status}).` };
    }

    const authors = await response.json();
    return { authors: Array.isArray(authors) ? authors : [], error: null };
  } catch {
    return { authors: [], error: "ავტორების მონაცემები დროებით მიუწვდომელია." };
  }
}

export async function fetchPostById(id) {
  const response = await fetch(`${API_BASE_URL}/posts/${id}`, {
    cache: "no-store",
  });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`სტატიის ჩატვირთვა ვერ მოხერხდა (${response.status})`);
  }

  const data = await response.json();
  if (!data || !data.id) {
    return null;
  }

  return enrichPost(data);
}

export async function fetchPostCommentsSafe(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/posts/${id}/comments`, {
      cache: "no-store",
    });

    if (!response.ok) {
      return { comments: [], error: "კომენტარების ჩატვირთვა ვერ მოხერხდა." };
    }

    const comments = await response.json();
    return { comments: Array.isArray(comments) ? comments : [], error: null };
  } catch {
    return { comments: [], error: "კომენტარების სერვერთან კავშირი ვერ დამყარდა." };
  }
}

export async function createPostRequest(payload) {
  const response = await fetch(`${API_BASE_URL}/posts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error("ახალი სტატიის გაგზავნა სერვერზე ვერ მოხერხდა.");
  }

  const created = await response.json();
  return enrichPost({
    ...payload,
    id: created.id || Date.now(),
  });
}

export async function updatePostRequest(id, payload) {
  const targetId = Number(id) > 100 ? 1 : id;
  const response = await fetch(`${API_BASE_URL}/posts/${targetId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...payload, id }),
  });

  if (!response.ok) {
    throw new Error("სტატიის განახლება ვერ მოხერხდა.");
  }

  await response.json();
  return enrichPost({ ...payload, id });
}

export async function deletePostRequest(id) {
  const targetId = Number(id) > 100 ? 1 : id;
  const response = await fetch(`${API_BASE_URL}/posts/${targetId}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("სტატიის წაშლა სერვერიდან ვერ მოხერხდა.");
  }

  return true;
}

export async function createCommentRequest(postId, payload) {
  const targetId = Number(postId) > 100 ? 1 : postId;
  const response = await fetch(`${API_BASE_URL}/posts/${targetId}/comments`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error("კომენტარის გაგზავნა ვერ მოხერხდა.");
  }

  const data = await response.json();
  return {
    ...payload,
    id: data.id || Date.now(),
    postId,
  };
}

export async function sendContactMessage(payload) {
  const response = await fetch(`${API_BASE_URL}/posts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: `[კონტაქტი] ${payload.subject}`,
      body: `ავტორი: ${payload.name} (${payload.email})\n\n${payload.message}`,
      userId: 1,
    }),
  });

  if (!response.ok) {
    throw new Error("შეტყობინების გაგზავნა ვერ მოხერხდა.");
  }

  return response.json();
}
