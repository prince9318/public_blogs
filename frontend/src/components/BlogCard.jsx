import { Link } from 'react-router-dom';
import { formatDate } from '../utils/formatDate';

function BlogCard({ post }) {
  const imageUrl = post.image_path ? `http://localhost${post.image_path}` : null;

  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="aspect-video w-full bg-slate-100">
        {imageUrl ? (
          <img src={imageUrl} alt={post.title} className="h-full w-full object-cover object-center" />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-slate-400">
            No image
          </div>
        )}
      </div>
      <div className="p-5">
      <h2 className="mb-2 line-clamp-2 text-xl font-semibold text-slate-900">
        <Link to={`/post/${post.id}`} className="hover:text-indigo-600">
          {post.title}
        </Link>
      </h2>
      <p className="mb-4 line-clamp-3 whitespace-pre-wrap text-sm text-slate-700">
        {post.content}
      </p>
      <div className="text-xs font-medium text-slate-500">
        By {post.author_name} - {formatDate(post.created_at)}
      </div>
      </div>
    </article>
  );
}

export default BlogCard;
