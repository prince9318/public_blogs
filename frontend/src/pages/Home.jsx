import { useEffect, useState } from 'react';
import BlogCard from '../components/BlogCard';
import Loader from '../components/Loader';
import { postService } from '../services/postService';

function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadPosts() {
      try {
        const data = await postService.getPosts();
        setPosts(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load posts');
      } finally {
        setLoading(false);
      }
    }

    loadPosts();
  }, []);

  if (loading) return <Loader label="Loading posts..." />;
  if (error) return <p className="rounded bg-red-50 p-3 text-sm text-red-700">{error}</p>;

  return (
    <section className="space-y-6">
      <div className="rounded-2xl border border-indigo-100 bg-gradient-to-r from-indigo-50 to-white p-6 shadow-sm">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Latest Public Posts</h1>
        <p className="mt-2 text-sm text-slate-600">
          Explore recent stories from the community.
        </p>
      </div>
      {posts.length === 0 ? (
        <p className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500 shadow-sm">
          No posts yet.
        </p>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {posts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </section>
  );
}

export default Home;
