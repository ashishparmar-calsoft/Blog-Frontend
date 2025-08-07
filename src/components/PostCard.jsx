import { useNavigate } from 'react-router-dom';

export default function PostCard({ posts }) {
  const navigate = useNavigate();

  return (
    <div className="max-w-4xl mx-auto space-y-6 mt-3 mb-3">
      {posts.map((post) => (
        <div key={post.id} className="bg-white rounded-lg shadow-md p-6">
          <div className="mb-3">
            <h2 className="text-xl font-bold text-gray-800">🚀 {post.title}</h2>
            <p className="text-sm text-gray-500 mt-1">
              By <span className="font-medium">{post.author}</span> • {post.date}
            </p>
          </div>

          <p className="text-gray-700 mb-4">{post.content}</p>

          <div className="flex items-center justify-between">
            <div className="space-x-2">
              <button
                className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded text-sm transition"
                onClick={() => navigate(`/post/${post.id}`)}
              >
                📖 Read
              </button>
              <button className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded text-sm transition">
                ❤️ Like
              </button>
            </div>
            <span className="text-sm text-gray-600">{post.likes} Likes</span>
          </div>
        </div>
      ))}
    </div>
  );
}
