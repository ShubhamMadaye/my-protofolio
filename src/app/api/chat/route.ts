import { NextResponse } from 'next/server';
import { personalBio } from '@/data/bio';

export async function POST(req: Request) {
  try {
    const { query } = await req.json();

    if (!query || typeof query !== 'string') {
      return NextResponse.json({ error: 'Query parameter is required' }, { status: 400 });
    }

    const q = query.toLowerCase();

    let reply = `Shubham Madaye is an AI / ML Engineer focused on Generative AI, intelligent systems, and applied machine learning (B.E. Computer Engineering, Rizvi College of Engineering, University of Mumbai, CGPA: 7.91/10). Ask about CogniCompanion, Customer Intelligence & Causal Decision Engine, AEGIS, or his technical skills!`;

    if (q.includes('cogni') || q.includes('medication') || q.includes('elderly')) {
      reply = `CogniCompanion (Implemented) is an integrated elderly medication adherence and safety platform. It combines a Kotlin & Jetpack Compose Android app, FastAPI backend, PostgreSQL + pgvector, and a React + TypeScript caregiver portal with deterministic medication safety rules, doctor connectivity, and WhatsApp integration.`;
    } else if (q.includes('causal') || q.includes('customer') || q.includes('shap')) {
      reply = `Customer Intelligence & Causal Decision Engine (Completed) is a data science and ML pipeline combining data preprocessing, model comparisons, causal analysis, experimentation, and SHAP explainability for evidence-based decisions.`;
    } else if (q.includes('aegis') || q.includes('agent')) {
      reply = `AEGIS (In Progress) is an experimental AI agent orchestration system built with Python and FastAPI, focusing on structured agent execution, request/response handling, and automated testing.`;
    } else if (q.includes('sentiment') || q.includes('nlp')) {
      reply = `Shubham created 'Employee Sentiment Analysis' using Python, NLTK, Scikit-Learn, and Pandas to evaluate workplace morale.`;
    } else if (q.includes('certificate') || q.includes('blockchain') || q.includes('ethereum')) {
      reply = `Shubham built the 'Certificate Verification System' on Ethereum with Solidity and Next.js for tamper-proof academic credential verification.`;
    } else if (q.includes('rail') || q.includes('booking')) {
      reply = `'Rail Connect' is a Next.js railway reservation platform with concurrency locks preventing seat double-booking.`;
    } else if (q.includes('datalens') || q.includes('excel')) {
      reply = `'DataLens' is an in-browser Excel analytics dashboard using Browser Web Workers and Chart.js.`;
    } else if (q.includes('contact') || q.includes('email') || q.includes('linkedin') || q.includes('github')) {
      reply = `You can reach Shubham via GitHub (${personalBio.socials.github}) or LinkedIn (${personalBio.socials.linkedin})${personalBio.socials.email ? `, or email ${personalBio.socials.email}` : ''}.`;
    }

    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json({ error: 'Failed to process AI query' }, { status: 500 });
  }
}
