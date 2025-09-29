import React from "react";

const PostList = ({ posts = [], title }) => {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {title && (
        <h2 className="text-3xl font-bold mb-6 text-center text-brown-700">
          {title}
        </h2>
      )}

      {posts.length === 0 ? (
        <p className="text-center text-gray-500">No posts found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <div
              key={post._id}
              className="bg-white border rounded-xl shadow hover:shadow-lg p-5 transition duration-200 flex flex-col justify-between"
            >
              {/* Image */}
              {post.image && (
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-40 object-cover rounded-lg mb-4"
                />
              )}

              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {post.title}
              </h3>
              <p className="text-gray-600 mb-4 line-clamp-3">{post.content}</p>
              <p className="text-sm text-gray-500">
                ✍️ By {post.author || "Anonymous"}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PostList;
