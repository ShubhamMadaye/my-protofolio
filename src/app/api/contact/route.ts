import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
    }

    // In production, integrate with Resend / EmailJS
    console.log(`[Contact Form Submission] Name: ${name}, Email: ${email}, Message: ${message}`);

    return NextResponse.json({ success: true, message: 'Message received successfully!' });
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
