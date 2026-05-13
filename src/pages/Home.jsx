import { useEffect, useState } from "react";
import axios from "axios";
import PostForm from "../components/PostForm";
import PostList from "../components/PostList";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/posts");
        setPosts(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const handleAddPost = async (newPost) => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/posts",
        newPost
      );
      setPosts((prev) => [res.data, ...prev]);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeletePost = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/posts/${id}`);
      setPosts((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  // 👉 ONLY 3 POSTS
  const limitedPosts = posts.slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50 p-6">

      <h1 className="text-3xl font-bold mb-6">📝 My Blog</h1>

      <div className="grid md:grid-cols-3 gap-6">

        {/* FORM */}
        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-semibold mb-3">Create Post</h2>
          <PostForm onAdd={handleAddPost} />
        </div>

        {/* POSTS */}
        <div className="md:col-span-2 bg-white p-4 rounded shadow">

          <h2 className="font-semibold mb-3">Latest Posts</h2>

          {loading ? (
            <p>Loading...</p>
          ) : limitedPosts.length === 0 ? (
            <p>No posts found</p>
          ) : (
            <PostList
              posts={limitedPosts}
              onDelete={handleDeletePost}
            />
          )}

          {/* 👉 Optional button */}
          <div className="mt-4 text-right">
            <a
              href="/articles"
              className="text-blue-600 hover:underline"
            >
              View All →
            </a>
          </div>

        </div>

      </div>
    </div>
  );
}