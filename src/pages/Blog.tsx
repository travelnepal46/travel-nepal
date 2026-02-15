import React, { useState, useEffect } from 'react';
import type { BlogPost } from '../types';

const Blog = () => {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);
  
  // Form State
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [imgUrl, setImgUrl] = useState('');

  // Load from LocalStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('nepal_blogs');
    if (saved) setBlogs(JSON.parse(saved));
  }, []);

  const handleAddBlog = (e: React.FormEvent) => {
    e.preventDefault();
    const newBlog: BlogPost = {
      id: Date.now().toString(),
      title,
      description: desc,
      image: imgUrl || 'https://images.unsplash.com/photo-1526481285228-1eb32888632e?w=500',
      date: new Date().toLocaleDateString()
    };
    const updated = [newBlog, ...blogs];
    setBlogs(updated);
    localStorage.setItem('nepal_blogs', JSON.stringify(updated));
    // Reset Form
    setTitle(''); setDesc(''); setImgUrl('');
  };

  const deleteBlog = (id: string) => {
    const updated = blogs.filter(b => b.id !== id);
    setBlogs(updated);
    localStorage.setItem('nepal_blogs', JSON.stringify(updated));
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-4xl font-bold text-gray-800">Travel Diaries</h1>
        <button 
          onClick={() => setIsAdmin(!isAdmin)}
          className="bg-gray-800 text-white px-4 py-2 rounded-md hover:bg-black transition"
        >
          {isAdmin ? "Exit Admin Mode" : "Admin Login"}
        </button>
      </div>

      {/* Admin Panel */}
      {isAdmin && (
        <form onSubmit={handleAddBlog} className="bg-gray-50 p-6 rounded-xl border-2 border-dashed border-red-200 mb-12">
          <h3 className="text-xl font-semibold mb-4 text-red-600">Add New Adventure</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input value={title} onChange={(e)=>setTitle(e.target.value)} placeholder="Blog Title" className="p-3 border rounded" required />
            <input value={imgUrl} onChange={(e)=>setImgUrl(e.target.value)} placeholder="Image URL (Unsplash)" className="p-3 border rounded" />
            <textarea value={desc} onChange={(e)=>setDesc(e.target.value)} placeholder="Description" className="p-3 border rounded md:col-span-2" rows={3} required />
          </div>
          <button type="submit" className="mt-4 bg-red-600 text-white px-6 py-2 rounded font-bold hover:bg-red-700">Publish Post</button>
        </form>
      )}

      {/* Blog Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {blogs.map(blog => (
          <article key={blog.id} className="group overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition">
            <img src={blog.image} alt={blog.title} className="h-56 w-full object-cover group-hover:scale-105 transition duration-500" />
            <div className="p-5">
              <span className="text-xs text-red-500 font-bold uppercase tracking-widest">{blog.date}</span>
              <h2 className="text-2xl font-bold my-2 group-hover:text-red-600 transition">{blog.title}</h2>
              <p className="text-gray-600 line-clamp-3">{blog.description}</p>
              {isAdmin && (
                <button onClick={() => deleteBlog(blog.id)} className="mt-4 text-red-500 font-medium hover:underline">Delete Post</button>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Blog;