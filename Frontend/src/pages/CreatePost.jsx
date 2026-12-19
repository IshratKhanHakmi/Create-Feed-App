import React from "react";
import axios from "axios";
import { Navigate } from "react-router";

const CreatePost = () => {
  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    axios
      .post("http://localhost:3000/create-post", formData)
      .then((res) => {
        console.log(res);
      })
      .catch((err) => {
        alert(err);
      });
  };

  return (
    <>
      <div className="bg-blue-100 w-dvw h-dvh flex justify-center items-center">
        <section className=" bg-white p-4 rounded-2xl">
          <div className="my-4 text-2xl font-semibold">Create Post</div>
          <form onSubmit={handleSubmit} className="flex flex-col gap-2">
            <input
              type="file"
              name="image"
              accept="image/*"
              className="border-2 p-2 rounded-2xl"
            />
            <input
              type="text"
              name="caption"
              placeholder="caption..."
              required
              className="border-2 p-2 rounded-2xl"
            />
            <button
              type="submit"
              className="border-2 rounded-2xl p-1 font-medium border-purple-500 text-purple-500"
            >
              Submit
            </button>
          </form>
        </section>
      </div>
    </>
  );
};
export default CreatePost;
