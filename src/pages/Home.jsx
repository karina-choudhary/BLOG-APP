import { useState, useEffect } from "react";
import axios from "axios";
import PostForm from "../components/PostForm";
import PostList from "../components/PostList";

export default function Home() {
  const [posts, setPosts] = useState([]);

  // backend se posts fetch karna
  useEffect(() => {
    axios.get("http://localhost:5000/api/posts")
      .then((res) => setPosts(res.data))
      .catch((err) => console.error("Error fetching posts:", err));
  }, []);

  // naya post add karne ka function
  const handleAddPost = async (newPost) => {
    try {
      const res = await axios.post("http://localhost:5000/api/posts", newPost);
      setPosts([res.data, ...posts]); // naya post top me add ho jaayega
    } catch (err) {
      console.error("Error adding post:", err);
    }
  };

  return (
    <div>
      {/* Post Form */}
      <section className="bg-white p-8 rounded-2xl shadow-md mb-12">
        <h2 className="text-2xl font-semibold mb-6">✍️ Create a New Post</h2>
        <PostForm onAdd={handleAddPost} />
      </section>

      {/* Post List */}
      <section>
        <h2 className="text-2xl font-semibold mb-8">📰 Recent Posts</h2>
        <PostList posts={posts} />
      </section>
    </div>
  );
}

