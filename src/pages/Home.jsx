import React, { useEffect, useState } from "react";
import API from "../api/api";

function Home() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const { data } = await API.get("/auth/post/getpost");
        setPosts(data.data); // ✅ correct
      } catch (err) {
        console.error(err);
      }
    };
    fetchPosts();
  }, []);

  const postCard = posts.map((p) => (
  <li
    key={p._id}
    className="bg-white shadow-md rounded-lg overflow-hidden flex flex-col items-center p-4 hover:shadow-xl transition-shadow duration-300"
  >
    <img
      className="h-60 w-60 object-cover rounded-md mb-3"
      src={p.image}
      alt="Post"
    />
    <p className="text-gray-700 text-center text-sm md:text-base">{p.caption}</p>
  </li>
));


  return (
    <div className="space-y-4">
      <ul>{postCard}</ul>
    </div>
  );
}

export default Home;