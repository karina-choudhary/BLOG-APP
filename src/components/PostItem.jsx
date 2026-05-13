export default function PostItem({ post, onDelete }) {
  return (
    <div className="bg-white p-4 shadow rounded">

      {post.image && (
        <img
          src={post.image}
          className="w-full h-40 object-cover"
        />
      )}

      <h3>{post.title}</h3>
      <p>{post.content}</p>

      <button onClick={() => onDelete(post._id)}>
        Delete
      </button>

    </div>
  );
}