import PostItem from "./PostItem";

export default function PostList({ posts, onDelete }) {
  if (!posts || posts.length === 0) {
    return <p>No posts available</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

      {posts.map((post) => (
        <PostItem
          key={post._id}
          post={post}
          onDelete={onDelete}
        />
      ))}

    </div>
  );
}
