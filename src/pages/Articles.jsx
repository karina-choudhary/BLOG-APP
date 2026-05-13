import { useEffect, useState } from "react";
import axios from "axios";
import PostList from "../components/PostList";

export default function Articles() {
  const [articles, setArticles] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const postsPerPage = 6;

  // FETCH
  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/posts");
        setArticles(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchArticles();
  }, []);

  // DELETE
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/posts/${id}`);
      setArticles((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  // PAGINATION
  const indexOfLast = currentPage * postsPerPage;
  const indexOfFirst = indexOfLast - postsPerPage;
  const currentPosts = articles.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(articles.length / postsPerPage);

  return (
    <div className="p-6">

      <PostList
        posts={currentPosts}
        onDelete={handleDelete}
      />

      {/* Pagination */}
      <div className="flex justify-center mt-6 space-x-2">

        <button
          onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
          disabled={currentPage === 1}
        >
          Prev
        </button>

        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            className={currentPage === i + 1 ? "font-bold" : ""}
          >
            {i + 1}
          </button>
        ))}

        <button
          onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
          disabled={currentPage === totalPages}
        >
          Next
        </button>

      </div>
    </div>
  );
}