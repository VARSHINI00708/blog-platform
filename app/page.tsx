'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Blog {
  _id: string;
  title: string;
  content: string;
  image: string;
  likes: any[];
  createdAt: string;
}

export default function Home() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await fetch('/api/blogs');
        const data = await res.json();
        if (res.ok && Array.isArray(data.blogs)) {
          setBlogs(data.blogs);
        } else {
          console.error('Failed to fetch blogs:', data.error);
          setBlogs([]);
        }
      } catch (error) {
        console.error('Failed to fetch blogs', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  if (loading) {
    return <div className="text-center mt-10">Loading...</div>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {blogs.map((blog) => (
        <div key={blog._id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
          <img src={blog.image} alt={blog.title} className="w-full h-48 object-cover" />
          <div className="p-4">
            <h2 className="text-xl font-semibold mb-2 text-gray-800 line-clamp-1">{blog.title}</h2>
            <p className="text-gray-600 mb-4 line-clamp-3">{blog.content}</p>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">
                {new Date(blog.createdAt).toLocaleDateString()}
              </span>
              <Link
                href={`/blog/${blog._id}`}
                className="text-indigo-600 hover:text-indigo-800 font-medium"
              >
                Read More
              </Link>
            </div>
          </div>
        </div>
      ))}
      {blogs.length === 0 && (
        <div className="col-span-full text-center text-gray-500 mt-10">
          No blogs found.
        </div>
      )}
    </div>
  );
}
