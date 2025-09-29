import { useEffect, useState } from "react";
import axios from "axios";

const Articles = () => {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/posts");
        setArticles(res.data);
      } catch (error) {
        console.error("Error fetching articles:", error);
      }
    };
    fetchArticles();
  }, []);

  return (
    <div>
      <h2 className="text-3xl font-bold mb-10 text-center text-blue-700">
        All Articles
      </h2>
      {articles.length === 0 ? (
        <p className="text-center text-gray-500">No articles found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <div key={article._id} className="post-card">
              <h3 className="post-title">{article.title}</h3>
              <p className="post-content">{article.content}</p>
              <div className="post-meta">
                <span>✍️ {article.author || "Anonymous"}</span>
                <span>📅 {new Date().toLocaleDateString()}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Articles;
