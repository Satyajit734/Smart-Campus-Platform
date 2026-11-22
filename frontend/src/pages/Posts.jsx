import React, { useEffect, useState } from "react";
import { api } from "../api";
import PageHeader from "../components/PageHeader";
import { dangerButton, field, glass, muted, page, primaryButton, softButton } from "../components/ui";

export default function Posts({ role, user }) {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [commentText, setCommentText] = useState({});
  const [comments, setComments] = useState({});
  const [keyword, setKeyword] = useState("");
  const [sortBy, setSortBy] = useState("latest");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingPostId, setEditingPostId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");

  const userId = user?._id || user?.id;
  const userRole = String(user?.role || role || "").toLowerCase();
  const isAdmin = userRole === "admin";

  // Load posts.
  const loadPosts = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await api("/posts");
      setPosts(data.posts || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  // Create post.
  const createPost = async (event) => {
    event.preventDefault();
    if (!title.trim() || !content.trim()) {
      setError("Title and content are required.");
      return;
    }

    try {
      setError("");
      await api("/posts", { method: "POST", body: JSON.stringify({ title: title.trim(), content: content.trim() }) });
      setTitle("");
      setContent("");
      await loadPosts();
    } catch (err) {
      setError(err.message);
    }
  };

  // Like post.
  const likePost = async (post) => {
    const liked = (post.likes || []).some((id) => String(id?._id || id) === String(userId));
    try {
      await api(`/posts/${post._id}/like`, { method: liked ? "DELETE" : "POST" });
      await loadPosts();
    } catch (err) {
      setError(err.message);
    }
  };

  // Search posts.
  const searchPosts = async (event) => {
    event.preventDefault();
    if (!keyword.trim()) {
      await loadPosts();
      return;
    }

    try {
      setLoading(true);
      setError("");
      const data = await api(`/posts/search?keyword=${encodeURIComponent(keyword.trim())}`);
      setPosts(data.posts || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Filter posts.
  const filterPosts = async (value) => {
    setSortBy(value);
    try {
      setLoading(true);
      setError("");
      const data = await api(`/posts/filter?sortBy=${value}`);
      setPosts(data.posts || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Edit helpers.
  const startEditPost = (post) => {
    setEditingPostId(post._id);
    setEditTitle(post.title);
    setEditContent(post.content);
  };

  const cancelEditPost = () => {
    setEditingPostId(null);
    setEditTitle("");
    setEditContent("");
  };

  // Update post.
  const updatePost = async (event, postId) => {
    event.preventDefault();
    if (!editTitle.trim() || !editContent.trim()) {
      setError("Title and content are required.");
      return;
    }

    try {
      setError("");
      await api(`/posts/${postId}`, { method: "PUT", body: JSON.stringify({ title: editTitle.trim(), content: editContent.trim() }) });
      cancelEditPost();
      await loadPosts();
    } catch (err) {
      setError(err.message);
    }
  };

  // Comments.
  const loadComments = async (postId) => {
    try {
      const data = await api(`/comments/${postId}`);
      setComments((old) => ({ ...old, [postId]: data.comments || [] }));
    } catch (err) {
      setError(err.message);
    }
  };

  const addComment = async (postId) => {
    const text = (commentText[postId] || "").trim();
    if (!text) return;

    try {
      await api(`/comments/${postId}`, { method: "POST", body: JSON.stringify({ content: text }) });
      setCommentText((old) => ({ ...old, [postId]: "" }));
      await loadComments(postId);
    } catch (err) {
      setError(err.message);
    }
  };

  const deleteComment = async (commentId, postId) => {
    if (!window.confirm("Delete this comment?")) return;
    try {
      setError("");
      await api(`/comments/${commentId}`, { method: "DELETE" });
      setComments((old) => ({ ...old, [postId]: (old[postId] || []).filter((comment) => comment._id !== commentId) }));
    } catch (err) {
      setError(err.message);
    }
  };

  const deletePost = async (post) => {
    if (!window.confirm("Delete this post?")) return;
    try {
      setError("");
      const endpoint = isAdmin ? `/posts/admin/${post._id}` : `/posts/${post._id}`;
      await api(endpoint, { method: "DELETE" });
      await loadPosts();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className={page}>
      <PageHeader eyebrowText="CAMPUS FEED" title="Posts" description="Announcements, conversations and campus updates in one shared campus feed." role={role} count={`${posts.length} Posts`} />

      {/* Create post. */}
      <form onSubmit={createPost} className={`${glass} mt-5 rounded-[26px] p-5 sm:p-6`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-[10px] font-bold tracking-[0.16em] text-cyan-600/70">CREATE POST</span>
          <span className="text-[10px] text-slate-400">{user?.name || "Campus User"}</span>
        </div>
        <div className="mt-4 grid gap-3">
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Post title" className={field} required />
          <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Share something with your campus…" rows="3" className={`${field} resize-y`} required />
        </div>
        <button className={`${primaryButton} mt-3`} type="submit">Publish <span>→</span></button>
      </form>

      {/* Search and filter. */}
      <div className={`${glass} mt-4 rounded-[22px] p-3`}>
        <div className="flex flex-col gap-2 sm:flex-row">
          <form onSubmit={searchPosts} className="flex min-w-0 flex-1 gap-2">
            <input className={`${field} py-2.5`} value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="Search posts…" />
            <button className={softButton} type="submit">Search</button>
          </form>
          <select value={sortBy} onChange={(e) => filterPosts(e.target.value)} className={`${field} py-2.5 sm:w-44`}>
            <option value="latest">Latest</option>
            <option value="oldest">Oldest</option>
            <option value="popular">Most Popular</option>
          </select>
          <button className={softButton} type="button" onClick={() => { setKeyword(""); setSortBy("latest"); loadPosts(); }}>Reset</button>
        </div>
      </div>

      {error && <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs leading-5 text-rose-700">{error}</div>}

      {loading ? (
        <div className={`${glass} mt-5 rounded-[26px] p-6 text-sm text-slate-500`}>Loading posts…</div>
      ) : posts.length === 0 ? (
        <div className={`${glass} mt-5 rounded-[26px] p-6`}><span className="text-[10px] font-bold tracking-[0.16em] text-cyan-600/70">CAMPUS</span><h3 className="mt-2 text-lg font-bold text-slate-900">No posts found</h3><p className={`${muted} mt-1`}>Create a post or try another search.</p></div>
      ) : (
        <div className="mt-5 space-y-4">
          {posts.map((post) => {
            const liked = (post.likes || []).some((id) => String(id?._id || id) === String(userId));
            const authorId = post.author?._id || post.author;
            const isOwner = String(authorId) === String(userId);
            const canDelete = isAdmin || isOwner;

            return (
              <article key={post._id} className={`${glass} rounded-[26px] p-5 sm:p-6`}>
                {/* Author. */}
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-full border border-cyan-300/35 bg-cyan-50 text-xs font-bold text-cyan-700">{post.author?.name?.slice(0, 1).toUpperCase() || "C"}</div>
                  <div>
                    <b className="block text-xs text-slate-700">{post.author?.name || "Campus user"}</b>
                    <small className="block text-[10px] text-slate-400">{new Date(post.createdAt).toLocaleString()}</small>
                  </div>
                </div>

                {editingPostId === post._id ? (
                  <form onSubmit={(event) => updatePost(event, post._id)} className="mt-5 rounded-2xl border border-cyan-200/70 bg-cyan-50/70 p-4">
                    <input value={editTitle} onChange={(e) => setEditTitle(e.target.value)} placeholder="Edit title" className={field} required />
                    <textarea value={editContent} onChange={(e) => setEditContent(e.target.value)} placeholder="Edit content" rows="3" className={`${field} mt-3 resize-y`} required />
                    <div className="mt-3 flex flex-wrap gap-2"><button className={softButton} type="submit">Save Changes</button><button className={softButton} type="button" onClick={cancelEditPost}>Cancel</button></div>
                  </form>
                ) : (
                  <>
                    <h3 className="mt-5 text-xl font-bold text-slate-900">{post.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-500">{post.content}</p>
                  </>
                )}

                {/* Actions. */}
                <div className="mt-5 flex flex-wrap gap-2">
                  <button className={softButton} type="button" onClick={() => likePost(post)} disabled={!userId}>{liked ? "♥" : "♡"} {post.likes?.length || 0}</button>
                  <button className={softButton} type="button" onClick={() => loadComments(post._id)}>Comments</button>
                  {isOwner && editingPostId !== post._id && <button className={softButton} type="button" onClick={() => startEditPost(post)}>Edit</button>}
                  {canDelete && <button className={dangerButton} type="button" onClick={() => deletePost(post)}>Delete</button>}
                </div>

                {comments[post._id] && (
                  <div className="mt-5 border-t border-slate-200/70 pt-4">
                    <div className="space-y-2">
                      {comments[post._id].map((comment) => {
                        const commentAuthorId = comment.author?._id || comment.author;
                        const isCommentOwner = String(commentAuthorId) === String(userId);
                        return (
                          <div key={comment._id} className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200/70 bg-white/45 px-3 py-2 text-xs text-slate-500">
                            <b className="text-slate-700">{comment.author?.name || "User"}</b>
                            <span className="flex-1">{comment.content}</span>
                            {isCommentOwner && <button className="text-[10px] font-semibold text-rose-600/80 hover:text-rose-700" type="button" onClick={() => deleteComment(comment._id, post._id)}>Delete</button>}
                          </div>
                        );
                      })}
                      {comments[post._id].length === 0 && <p className="text-xs text-slate-400">No comments yet.</p>}
                    </div>

                    <div className="mt-3 flex gap-2">
                      <input value={commentText[post._id] || ""} onChange={(e) => setCommentText((old) => ({ ...old, [post._id]: e.target.value }))} placeholder="Write a comment…" className={`${field} py-2.5`} />
                      <button className={softButton} type="button" onClick={() => addComment(post._id)}>Send</button>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
