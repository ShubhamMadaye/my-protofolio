import { NextResponse } from 'next/server';
import { personalBio } from '@/data/bio';
import { projectsData } from '@/data/projects';

export async function POST(req: Request) {
  try {
    const { query } = await req.json();

    if (!query) {
      return NextResponse.json({ error: 'Query parameter is required' }, { status: 400 });
    }

    const q = query.toLowerCase();

    let reply = `Shubham Madaye is an AI Engineer & Full Stack Developer (CGPA: 7.87/10, Computer Engineering at University of Mumbai). Feel free to ask about his technical skills or projects!`;

    if (q.includes('sentiment') || q.includes('nlp')) {
      reply = `Shubham created 'Employee Sentiment Analysis' using Python, NLTK, Scikit-Learn, and Pandas to evaluate workplace morale with 94.2% accuracy!`;
    } else if (q.includes('certificate') || q.includes('blockchain') || q.includes('ethereum')) {
      reply = `Shubham built the 'Certificate Verification System' on Ethereum with Solidity and Next.js for tamper-proof academic credential verification.`;
    } else if (q.includes('rail') || q.includes('booking')) {
      reply = `'Rail Connect' is a Next.js 15 railway reservation platform with concurrency locks preventing seat double-booking.`;
    } else if (q.includes('datalens') || q.includes('excel')) {
      reply = `'DataLens' is an in-browser Excel analytics dashboard parsing 100k rows in under 300ms using Browser Web Workers and Chart.js.`;
    } else if (q.includes('contact') || q.includes('email')) {
      reply = `You can email Shubham directly at ${personalBio.socials.email} or connect on LinkedIn at ${personalBio.socials.linkedin}.`;
    }

    return NextResponse.json({ reply });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to process AI query' }, { status: 500 });
  }
}
