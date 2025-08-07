
import './App.css'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from './components/Navbar'
import PostCard from './components/PostCard'
import CreatePost from './components/CreatePost';
import Footer from './components/Footer';
import Home from './pages/Home';
import FullPost from './components/FullPost';
import Login from './components/Login';
import Register from './components/Register';

function App() {
  const dummyPosts = [
  {
    id: 1,
    title: "Post One",
    author: "John Doe",
    date: "2025-08-06",
    content: "This is the content of the first post. lorem*12 fkvnjeorfswerovn efbsdiv  eifuqoddv aef  weifbdifb e efbie ",
    likes: 10,
  },
  {
    id: 2,
    title: "Post Two",
    author: "Jane Smith",
    date: "2025-08-05",
    content: "Second post content goes here.",
    likes: 7,
  },
];
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home posts={dummyPosts}/>} />
        <Route path="/post" element={<CreatePost/>} />
        <Route path="/post/:id" element={<FullPost posts={dummyPosts}/>} />
        <Route path="/mypost" element={<PostCard posts={[{id: 1,
                                  title: "Understanding Tailwind CSS",
                                  author: "Parmar Jee",
                                  date: "August 5, 2025",
                                  content: "Tailwind CSS is a utility-first CSS framework packed with classes...",
                                  likes: 12}]}/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/register" element={<Register/>} />
      </Routes>
      <Footer/>
    </Router>
  )
}

export default App
