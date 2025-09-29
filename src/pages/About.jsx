export default function About() {
  return (
    <div className="max-w-5xl mx-auto p-10 mt-10 bg-gradient-to-br from-white to-indigo-50 rounded-2xl shadow-lg">
      {/* Title */}
      <h1 className="text-4xl font-extrabold mb-6 text-center text-indigo-700">
        🚀 About This Blog
      </h1>

      {/* Blog Intro */}
      <p className="text-gray-700 text-lg leading-relaxed mb-12 text-center max-w-3xl mx-auto">
        Welcome to <span className="font-semibold">My Blog</span> ✍️  
        A space where I share{" "}
        <span className="text-indigo-600">tech insights, coding tutorials, and personal growth stories</span>.  
        My goal is to make learning <span className="font-semibold">simple, fun, and impactful</span>.
      </p>

      {/* About Me */}
      <div className="mb-12 flex flex-col items-center text-center bg-white p-6 rounded-xl shadow-md">
        <img
          src="karina.jpg"
          alt="Author"
          className="w-28 h-28 rounded-full shadow-md mb-4 border-4 border-indigo-100"
        />
        <h2 className="text-2xl font-bold text-gray-800 mb-2">👤 About Me</h2>
        <p className="text-gray-600 leading-relaxed max-w-2xl">
          Hi, I'm <span className="font-semibold">Karina Choudhary</span> 👩‍💻  
          A passionate developer who loves building projects, exploring new technologies,  
          and sharing knowledge with the community.  
          I believe in <span className="text-indigo-600">learning by doing</span> and inspiring others through writing.
        </p>
        <p className="mt-3 text-sm text-indigo-500 italic">
          “Code. Learn. Share. Repeat.” 💡
        </p>
      </div>

      {/* Mission */}
      <div className="mb-12 text-center bg-white p-6 rounded-xl shadow-md">
        <h2 className="text-2xl font-bold text-gray-800 mb-3">🎯 Mission</h2>
        <p className="text-gray-600 leading-relaxed max-w-2xl mx-auto">
          To empower students & developers by{" "}
          <span className="text-indigo-600 font-semibold">breaking down complex topics</span>  
          into easy-to-understand content and motivating others to grow every day.
        </p>
      </div>

      {/* Contact */}
      <div className="text-center bg-white p-6 rounded-xl shadow-md">
        <h2 className="text-2xl font-bold text-gray-800 mb-3">📬 Get in Touch</h2>
        <p className="text-gray-600 mb-4">
          Have questions, ideas, or just want to say hi?  
          Reach me at:  </p>
          <button
  onClick={() => (window.location.href = "mailto:karina@email.com")}
  className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg shadow-md transition duration-200"
>
  💌 Let’s Connect
</button>

         </div>
    </div>
  );
}
