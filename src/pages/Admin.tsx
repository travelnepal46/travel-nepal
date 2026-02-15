import { useState, useEffect } from "react";
import type { BlogType } from "../types/Blog";

const Admin = () => {
  const [blogs, setBlogs] = useState<BlogType[]>([]);
  const [title, setTitle] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    const storedBlogs = localStorage.getItem("blogs");
    if (storedBlogs) {
      setBlogs(JSON.parse(storedBlogs));
    }
  }, []);

  const handleAdd = () => {
    const newBlog: BlogType = {
      id: Date.now(),
      title,
      image,
      description,
    };

    const updatedBlogs = [...blogs, newBlog];
    setBlogs(updatedBlogs);
    localStorage.setItem("blogs", JSON.stringify(updatedBlogs));

    setTitle("");
    setImage("");
    setDescription("");
  };

  const handleDelete = (id: number) => {
    const updatedBlogs = blogs.filter((blog) => blog.id !== id);
    setBlogs(updatedBlogs);
    localStorage.setItem("blogs", JSON.stringify(updatedBlogs));
  };

  return (
    <div className="container mx-auto py-16">
      <h1 className="text-3xl font-bold mb-6">Admin Panel</h1>

      <div className="bg-white p-6 shadow rounded mb-10">
        <input
          type="text"
          placeholder="Title"
          className="border p-2 w-full mb-3"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="text"
          placeholder="Image URL"
          className="border p-2 w-full mb-3"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />
        <textarea
          placeholder="Description"
          className="border p-2 w-full mb-3"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button
          onClick={handleAdd}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Add Blog
        </button>
      </div>

      <h2 className="text-xl font-bold mb-4">Manage Blogs</h2>
      {blogs.map((blog) => (
        <div key={blog.id} className="flex justify-between bg-gray-100 p-3 mb-2">
          <span>{blog.title}</span>
          <button
            onClick={() => handleDelete(blog.id)}
            className="text-red-600"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};

export default Admin;
