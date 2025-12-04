const mongoose = require('mongoose');
require('dotenv').config({ path: '.env.local' });

const MONGODB_URI = process.env.MONGODB_URI;

const BlogSchema = new mongoose.Schema(
    {
        image: {
            type: String,
            required: true,
        },
        title: {
            type: String,
            required: true,
        },
        content: {
            type: String,
            required: true,
        },
        likes: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User",
                default: [],
            },
        ],
        comments: [],
    },
    { timestamps: true }
);

const Blog = mongoose.models.Blog || mongoose.model("Blog", BlogSchema);

const sampleBlogs = [
    {
        title: "Getting Started with Next.js 16",
        image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop",
        content: `Next.js 16 brings exciting new features and improvements to the React framework. In this post, we'll explore the latest updates and how they can enhance your development workflow.

The new Turbopack compiler offers blazing-fast builds and hot module replacement. Server Components are now more powerful than ever, allowing for better performance and user experience.

Key features include:
- Improved caching strategies
- Enhanced image optimization
- Better TypeScript support
- Streamlined API routes

Whether you're building a simple blog or a complex web application, Next.js 16 provides the tools you need to succeed.`,
    },
    {
        title: "Mastering MongoDB: Tips and Tricks",
        image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&h=400&fit=crop",
        content: `MongoDB is a powerful NoSQL database that offers flexibility and scalability. Here are some essential tips to help you get the most out of MongoDB.

1. Use indexes wisely - They can dramatically improve query performance
2. Design your schema with your queries in mind
3. Leverage aggregation pipelines for complex data transformations
4. Monitor your database performance regularly

Understanding these concepts will help you build more efficient and scalable applications. MongoDB's document-based structure makes it perfect for modern web applications.

Remember to always validate your data and use proper error handling in your applications.`,
    },
    {
        title: "The Future of Web Development",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=400&fit=crop",
        content: `Web development is constantly evolving, with new technologies and frameworks emerging every year. Let's explore what the future holds for developers.

Artificial Intelligence and machine learning are becoming integral parts of web applications. From chatbots to personalized recommendations, AI is transforming user experiences.

Key trends to watch:
- Progressive Web Apps (PWAs)
- WebAssembly for high-performance applications
- Serverless architecture
- Edge computing
- Enhanced security measures

The future is bright for web developers who stay curious and continue learning. Embrace new technologies while maintaining a solid foundation in core web principles.`,
    },
];

async function seedBlogs() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('Connected to MongoDB');

        // Clear existing blogs
        await Blog.deleteMany({});
        console.log('Cleared existing blogs');

        // Insert sample blogs
        const blogs = await Blog.insertMany(sampleBlogs);
        console.log(`Successfully created ${blogs.length} sample blogs`);

        await mongoose.connection.close();
        console.log('Database connection closed');
    } catch (error) {
        console.error('Error seeding blogs:', error);
        process.exit(1);
    }
}

seedBlogs();
