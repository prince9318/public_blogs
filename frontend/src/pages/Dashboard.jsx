import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { postService } from '../services/postService';
import { formatDate } from '../utils/formatDate';

function Dashboard() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [myPosts, setMyPosts] = useState([]);
  const [editPostId, setEditPostId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');
  const [editImageFile, setEditImageFile] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetchingPosts, setFetchingPosts] = useState(true);
  const [savingEdit, setSavingEdit] = useState(false);

  useEffect(() => {
    loadMyPosts();
  }, []);

  async function loadMyPosts() {
    setFetchingPosts(true);
    try {
      const data = await postService.getMyPosts();
      setMyPosts(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load your posts');
    } finally {
      setFetchingPosts(false);
    }
  }

  async function handleCreate(event) {
    event.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const post = await postService.createPost(title, content, imageFile);
      setMyPosts((current) => [post, ...current]);
      setTitle('');
      setContent('');
      setImageFile(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create post');
    } finally {
      setLoading(false);
    }
  }

  function startEdit(post) {
    setEditPostId(post.id);
    setEditTitle(post.title);
    setEditContent(post.content);
    setEditImageFile(null);
  }

  async function handleUpdate(event) {
    event.preventDefault();
    if (!editPostId) return;
    setError(null);
    setSavingEdit(true);
    try {
      const updated = await postService.updatePost(editPostId, editTitle, editContent, editImageFile);
      setMyPosts((current) => current.map((post) => (post.id === updated.id ? updated : post)));
      setEditPostId(null);
      setEditImageFile(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update post');
    } finally {
      setSavingEdit(false);
    }
  }

  return (
    <section className="space-y-6">
      <div className="rounded-2xl border border-indigo-100 bg-gradient-to-r from-indigo-50 to-white p-6 shadow-sm">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">My Dashboard</h1>
        <p className="mt-2 text-sm text-slate-600">
          Create posts, see all your posts, and edit them in one place.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-24">
            <h2 className="mb-1 text-xl font-semibold">Create New Post</h2>
            <p className="mb-5 text-sm text-slate-500">Write your story and optionally attach an image.</p>
            <form onSubmit={handleCreate} className="space-y-4">
              <input
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="Post title"
                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none ring-indigo-200 transition focus:ring-4"
                required
              />
              <textarea
                value={content}
                onChange={(event) => setContent(event.target.value)}
                placeholder="Write your content..."
                className="min-h-36 w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none ring-indigo-200 transition focus:ring-4"
                required
              />
              <input
                type="file"
                accept="image/*"
                onChange={(event) => setImageFile(event.target.files?.[0] || null)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
              />
              {error && <p className="text-sm text-red-600">{error}</p>}
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 font-medium text-white transition hover:bg-indigo-500 disabled:opacity-50"
              >
                {loading ? 'Publishing...' : 'Publish Post'}
              </button>
            </form>
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-xl font-semibold">My Posts</h2>
            {fetchingPosts ? (
              <p className="text-sm text-slate-500">Loading your posts...</p>
            ) : myPosts.length === 0 ? (
              <p className="rounded-lg bg-slate-50 p-4 text-sm text-slate-500">
                You have not created any posts yet.
              </p>
            ) : (
              <div className="space-y-4">
                {myPosts.map((post) => {
                  const imageUrl = post.image_path ? `http://localhost${post.image_path}` : null;
                  const isEditing = editPostId === post.id;

                  return (
                    <article key={post.id} className="rounded-xl border border-slate-200 p-4">
                      {imageUrl && (
                        <img
                          src={imageUrl}
                          alt={post.title}
                          className="mb-3 aspect-video w-full rounded-lg object-cover object-center"
                        />
                      )}
                      <h3 className="text-lg font-semibold text-slate-900">{post.title}</h3>
                      <p className="mt-1 line-clamp-3 whitespace-pre-wrap text-sm text-slate-600">{post.content}</p>
                      <div className="mt-2 text-xs text-slate-500">{formatDate(post.created_at)}</div>
                      <div className="mt-3 flex items-center gap-2">
                        <Link
                          to={`/post/${post.id}`}
                          className="rounded-md border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                        >
                          View
                        </Link>
                        <button
                          type="button"
                          onClick={() => startEdit(post)}
                          className="rounded-md bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-700"
                        >
                          Edit
                        </button>
                      </div>

                      {isEditing && (
                        <form onSubmit={handleUpdate} className="mt-4 space-y-3 rounded-lg bg-slate-50 p-4">
                          <input
                            value={editTitle}
                            onChange={(event) => setEditTitle(event.target.value)}
                            className="w-full rounded-lg border border-slate-300 px-3 py-2"
                            required
                          />
                          <textarea
                            value={editContent}
                            onChange={(event) => setEditContent(event.target.value)}
                            className="min-h-28 w-full rounded-lg border border-slate-300 px-3 py-2"
                            required
                          />
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(event) => setEditImageFile(event.target.files?.[0] || null)}
                            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                          />
                          <div className="flex gap-2">
                            <button
                              type="submit"
                              disabled={savingEdit}
                              className="rounded-md bg-indigo-600 px-3 py-2 text-xs font-medium text-white hover:bg-indigo-500 disabled:opacity-50"
                            >
                              {savingEdit ? 'Saving...' : 'Save'}
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditPostId(null)}
                              className="rounded-md border border-slate-300 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-white"
                            >
                              Cancel
                            </button>
                          </div>
                        </form>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Dashboard;
