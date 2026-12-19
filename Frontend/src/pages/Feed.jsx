import { useState, useEffect } from "react";
import React from "react";
import axios from "axios";
function Feed() {
  const [posts, setPosts] = useState([
    {
      _id: "01",
      image:
        "https://ik.imagekit.io/uyryyrz7m/image_Jiw0nnrWC.jpg?updatedAt=1796592411530",
      caption: "beautiful scienry",
    },
  ]);

  useEffect(() => {
    axios.get("http://localhost:3000/post").then((result) => {
      setPosts(result.data.post);
    });
  }, []);

  return (
    <>
      <section className="bg-blue-100 w-dvw h-dvh flex flex-col justify-start items-center">
        {posts.length > 0 ? (
          posts.map((post) => (
            <div key={post._id} className="bg-white p-4 rounded-2xl my-2 w-fit">
              <img src={post.image} alt="image" className="size-52" />
              <p className="border-t-2 my-2">{post.caption}</p>
            </div>
          ))
        ) : (
          <h1>no posts available</h1>
        )}
      </section>
    </>
  );
}

export default Feed;
