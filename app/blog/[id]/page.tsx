'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useParams, useRouter } from 'next/navigation';

interface Comment {
    _id: string;
    userId: { _id: string; name: string };
    text: string;
    createdAt: string;
}

interface Blog {
    _id: string;
    title: string;
    content: string;
    image: string;
    likes: string[];
    comments: Comment[];
    createdAt: string;
}

export default function BlogDetail() {
    const { id } = useParams();
    const { user } = useAuth();
    const [blog, setBlog] = useState<Blog | null>(null);
    const [loading, setLoading] = useState(true);
    const [commentText, setCommentText] = useState('');
    const router = useRouter();

    useEffect(() => {
        const fetchBlog = async () => {
            try {
                const res = await fetch(`/api/blogs/${id}`);
                const data = await res.json();
                if (res.ok) {
                    setBlog(data.blog);
                } else {
                    router.push('/');
                }
            } catch (error) {
                console.error('Failed to fetch blog', error);
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchBlog();
        }
    }, [id, router]);

    const handleLike = async () => {
        if (!user) {
            router.push('/login');
            return;
        }

        try {
            const res = await fetch(`/api/blogs/${id}/like`, {
                method: 'POST',
            });
            const data = await res.json();
            if (res.ok) {
                setBlog((prev) => prev ? { ...prev, likes: data.likes } : null);
            }
        } catch (error) {
            console.error('Failed to like blog', error);
        }
    };

    const handleComment = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) {
            router.push('/login');
            return;
        }

        try {
            const res = await fetch(`/api/blogs/${id}/comment`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text: commentText }),
            });
            const data = await res.json();
            if (res.ok) {
                setBlog((prev) => prev ? { ...prev, comments: data.comments } : null);
                setCommentText('');
            }
        } catch (error) {
            console.error('Failed to add comment', error);
        }
    };

    const handleDeleteComment = async (commentId: string) => {
        if (!confirm('Are you sure?')) return;

        try {
            const res = await fetch(`/api/blogs/${id}/comment`, {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ commentId }),
            });
            const data = await res.json();
            if (res.ok) {
                setBlog((prev) => prev ? { ...prev, comments: data.comments } : null);
            }
        } catch (error) {
            console.error('Failed to delete comment', error);
        }
    };

    if (loading) return <div className="text-center mt-10">Loading...</div>;
    if (!blog) return <div className="text-center mt-10">Blog not found</div>;

    const isLiked = user && blog.likes.includes(user._id);

    return (
        <div className="max-w-4xl mx-auto">
            <img src={blog.image} alt={blog.title} className="w-full h-96 object-cover rounded-lg shadow-md mb-8" />
            <h1 className="text-4xl font-bold mb-4 text-white">{blog.title}</h1>
            <div className="flex items-center justify-between mb-8 text-gray-600">
                <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
                <button
                    onClick={handleLike}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-full ${isLiked ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-600'
                        } hover:bg-opacity-80 transition-colors`}
                >
                    <span>{isLiked ? '❤️' : '🤍'}</span>
                    <span>{blog.likes.length} Likes</span>
                </button>
            </div>
            <div className="prose max-w-none mb-12 text-white whitespace-pre-wrap">
                {blog.content}
            </div>

            <div className="border-t pt-8">
                <h2 className="text-2xl font-bold mb-6">Comments ({blog.comments.length})</h2>

                {user ? (
                    <form onSubmit={handleComment} className="mb-8">
                        <textarea
                            value={commentText}
                            onChange={(e) => setCommentText(e.target.value)}
                            className="w-full p-4 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                            placeholder="Add a comment..."
                            rows={3}
                            required
                        />
                        <button
                            type="submit"
                            className="mt-2 bg-indigo-600 text-white px-6 py-2 rounded-md hover:bg-indigo-700"
                        >
                            Post Comment
                        </button>
                    </form>
                ) : (
                    <p className="mb-8 text-gray-600">Please <a href="/login" className="text-indigo-600 hover:underline">login</a> to comment.</p>
                )}

                <div className="space-y-6">
                    {blog.comments.map((comment) => (
                        <div key={comment._id} className="bg-gray-50 p-4 rounded-lg">
                            <div className="flex justify-between items-start mb-2">
                                <span className="font-semibold text-gray-900">{comment.userId?.name || 'Unknown User'}</span>
                                <span className="text-sm text-gray-500">
                                    {new Date(comment.createdAt).toLocaleDateString()}
                                </span>
                            </div>
                            <p className="text-gray-700">{comment.text}</p>
                            {user && (user._id === comment.userId?._id || user.role === 'admin') && (
                                <button
                                    onClick={() => handleDeleteComment(comment._id)}
                                    className="mt-2 text-sm text-red-600 hover:text-red-800"
                                >
                                    Delete
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
