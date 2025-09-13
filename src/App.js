import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import BlogFeed from './components/BlogFeed';
import CreatePost from './components/CreatePost';

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<BlogFeed />} />
        <Route path="/create" element={<CreatePost />} />
      </Routes>
    </Router>
  );
}

export default App;

