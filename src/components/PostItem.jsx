// components/PostItem.jsx
export default function PostItem({ post }) {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 mb-4">
      <h3 className="text-lg font-bold">{post.title}</h3>
      <p className="text-gray-700 mt-2">{post.content}</p>
      <p className="text-sm text-gray-500 mt-2">By {post.author || "Anonymous"}</p>
    </div>
  );
}


