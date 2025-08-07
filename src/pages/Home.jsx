import PostCard from "../components/PostCard";
import { useState } from "react";
export default function Home({posts}){
    // const [posts, setPosts] = useState([])

//     const posts = [
//   {
//     id: 1,
//     title: "Understanding Tailwind CSS",
//     author: "Parmar Jee",
//     date: "August 5, 2025",
//     content: "Tailwind CSS is a utility-first CSS framework packed with classes...",
//     likes: 12
//   },
//   {
//     id: 2,
//     title: "React Router Simplified",
//     author: "Parmar Jee",
//     date: "August 4, 2025",
//     content: "React Router allows dynamic routing in React apps...",
//     likes: 8
//   },
//   {
//     id: 2,
//     title: "React Router Simplified",
//     author: "Parmar Jee",
//     date: "August 4, 2025",
//     content: "React Router allows dynamic routing in React apps...",
//     likes: 8
//   }

// ];

    return(
        <>
            <div class="text-center my-8">
                <h2 class="text-2xl md:text-3xl font-bold text-gray-800 border-b-4 border-blue-500 inline-block pb-1">
                    🔥 Top 5 Posts of This Weekend
                </h2>
            </div>
            <PostCard  posts={posts}/>

        </>
    )
}