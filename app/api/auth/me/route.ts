import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import { getAuthToken, verifyToken } from '@/lib/auth';

export async function GET() {
    try {
        await dbConnect();
        const token = await getAuthToken();

        if (!token) {
            return NextResponse.json({ user: null }, { status: 200 });
        }

        const decoded: any = verifyToken(token);
        if (!decoded) {
            return NextResponse.json({ user: null }, { status: 200 });
        }

        const user = await User.findById(decoded.userId).select('-password');
        if (!user) {
            return NextResponse.json({ user: null }, { status: 200 });
        }

        return NextResponse.json(
            {
                user: {
                    _id: user._id,
                    name: user.name,
                    email: user.email,
                    role: user.role,
                },
            },
            { status: 200 }
        );
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
