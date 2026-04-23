import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Loader from '../components/Loader';
import { postService } from '../services/postService';
import { formatDate } from '../utils/formatDate';

function BlogDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');
  const [editImageFile, setEditImageFile] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function loadPost() {
      if (!id) return;
      try {
        const data = await postService.getPost(id);
        setPost(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load post');
      } finally {
        setLoading(false);
      }
    }
    loadPost();
  }, [id]);

  if (loading) return <Loader label="Loading post..." />;
  if (error) return <p className="rounded bg-red-50 p-3 text-sm text-red-700">{error}</p>;
  if (!post) return <p className="rounded bg-white p-4 text-sm text-slate-500">Post not found.</p>;

  const imageUrl = post.image_path ? `http://localhost${post.image_path}` : null;
  const canEdit = Boolean(user && user.id === post.user_id);

  async function handleUpdate(event) {
    event.preventDefault();
    setError(null);
    setSaving(true);
    try {
      const updated = await postService.updatePost(post.id, editTitle, editContent, editImageFile);
      setPost(updated);
      setEditMode(false);
      setEditImageFile(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update post');
    } finally {
      setSaving(false);
    }
  }

  function startEdit() {
    setEditTitle(post.title);
    setEditContent(post.content);
    setEditImageFile(null);
    setEditMode(true);
  }

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <Link to="/" className="mb-4 inline-block text-sm text-indigo-600">
        Back to posts
      </Link>
      {imageUrl && (
        <div className="mb-5 overflow-hidden rounded-xl bg-slate-100">
          <img
            src={imageUrl}
            alt={post.title}
            className="aspect-video w-full object-cover object-center"
          />
        </div>
      )}
      <h1 className="mb-2 text-3xl font-bold">{post.title}</h1>
      <p className="mb-6 text-xs text-slate-500">
        By {post.author_name} - {formatDate(post.created_at)}
      </p>
      <div className="whitespace-pre-wrap text-slate-700">{post.content}</div>

      {canEdit && !editMode && (
        <button
          type="button"
          onClick={startEdit}
          className="mt-6 rounded bg-slate-900 px-4 py-2 text-sm text-white hover:bg-slate-700"
        >
          Edit My Post
        </button>
      )}

      {canEdit && editMode && (
        <form onSubmit={handleUpdate} className="mt-6 space-y-3 rounded border border-slate-200 p-4">
          <h2 className="text-lg font-semibold">Edit Post</h2>
          <input
            value={editTitle}
            onChange={(event) => setEditTitle(event.target.value)}
            className="w-full rounded border border-slate-300 px-3 py-2"
            required
          />
          <textarea
            value={editContent}
            onChange={(event) => setEditContent(event.target.value)}
            className="min-h-40 w-full rounded border border-slate-300 px-3 py-2"
            required
          />
          <input
            type="file"
            accept="image/*"
            onChange={(event) => setEditImageFile(event.target.files?.[0] || null)}
            className="w-full rounded border border-slate-300 px-3 py-2"
          />
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={saving}
              className="rounded bg-indigo-600 px-4 py-2 text-sm text-white disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
            <button
              type="button"
              onClick={() => setEditMode(false)}
              className="rounded border border-slate-300 px-4 py-2 text-sm"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </article>
  );
}

export default BlogDetail;
