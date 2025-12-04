import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Blog from '@/models/Blog';
import { getAuthToken, verifyToken } from '@/lib/auth';

export async function GET() {
    try {
        await dbConnect();
        const blogs = await Blog.find().sort({ createdAt: -1 }).populate('likes', 'name');
        return NextResponse.json({ blogs }, { status: 200 });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        await dbConnect();
        const token = await getAuthToken();
        if (!token) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const decoded: any = verifyToken(token);
        if (!decoded || decoded.role !== 'admin') {
            return NextResponse.json({ error: 'Forbidden: Admin only' }, { status: 403 });
        }

        const { title, content, image } = await req.json();

        if (!title || !content || !image) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        const blog = await Blog.create({
            title,
            content,
            image,
        });

        return NextResponse.json({ blog }, { status: 201 });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
