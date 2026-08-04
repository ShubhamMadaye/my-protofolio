import { BlogPost } from "@/types";

export const blogPostsData: BlogPost[] = [
  {
    slug: "building-an-employee-sentiment-analysis-system",
    title: "Building an Employee Sentiment Analysis System with NLP",
    excerpt:
      "A walkthrough of building a sentiment analysis system using Natural Language Processing techniques to analyze employee reviews and generate meaningful insights.",
    date: "2026-07-28",
    readTime: "8 min read",
    category: "Machine Learning",
    content: `
# Building an Employee Sentiment Analysis System

Understanding employee feedback can help organizations improve workplace culture and employee satisfaction. However, manually analyzing thousands of reviews is both time-consuming and inconsistent.

To address this challenge, I built an Employee Sentiment Analysis system that processes textual reviews and classifies them based on sentiment.

## Technologies Used

- Python
- Pandas
- NLTK
- VADER
- Scikit-Learn
- Matplotlib

## Project Highlights

- Data cleaning and preprocessing
- Text normalization
- Sentiment classification
- Company-wise comparison
- Interactive visualizations

This project helped me understand the complete NLP pipeline, from preprocessing raw text to visualizing meaningful business insights.
`
  },

  {
    slug: "blockchain-based-certificate-verification",
    title: "Building a Blockchain-Based Certificate Verification System",
    excerpt:
      "Exploring how Ethereum smart contracts can be used to securely verify academic certificates without relying on centralized databases.",
    date: "2026-06-15",
    readTime: "7 min read",
    category: "Blockchain",
    content: `
# Building a Blockchain-Based Certificate Verification System

Certificate verification is still a slow and manual process in many institutions. This project explores how blockchain technology can simplify verification while preventing document forgery.

## Technologies Used

- Next.js
- Node.js
- Solidity
- Hardhat
- MongoDB
- Ethereum

## Workflow

1. Upload a certificate
2. Generate a SHA-256 hash
3. Store the hash on the blockchain
4. Verify certificates using the stored hash

Working on this project gave me practical experience with Ethereum smart contracts, cryptographic hashing, and decentralized application development.
`
  },

  {
    slug: "building-full-stack-applications-with-nextjs",
    title: "Building Full-Stack Applications with Next.js",
    excerpt:
      "Lessons learned while developing scalable web applications using the App Router, Server Components, and modern React features.",
    date: "2026-05-10",
    readTime: "6 min read",
    category: "Next.js",
    content: `
# Building Full-Stack Applications with Next.js

Next.js has become my preferred framework for developing modern web applications because it combines performance, scalability, and an excellent developer experience.

## Concepts I Explored

- App Router
- Server Components
- Route Handlers
- Server Actions
- Metadata API
- Image Optimization
- Dynamic Rendering

Using these features helped me build applications that are faster, more maintainable, and optimized for search engines.
`
  },

  {
    slug: "lessons-from-building-rail-connect",
    title: "Lessons Learned While Building Rail Connect",
    excerpt:
      "Building a railway booking platform taught me valuable lessons about authentication, database design, API development, and responsive interfaces.",
    date: "2026-03-18",
    readTime: "5 min read",
    category: "Full Stack",
    content: `
# Lessons Learned While Building Rail Connect

Rail Connect is a railway booking and management platform designed to simulate the workflow of a real-world reservation system.

## Technology Stack

- Next.js
- Node.js
- Prisma
- SQLite

## Key Learnings

- User authentication
- Database relationships
- CRUD operations
- API design
- Responsive UI development

Developing this project improved both my frontend and backend development skills while helping me understand how larger applications are structured.
`
  },

  {
    slug: "my-learning-journey-in-data-science-and-machine-learning",
    title: "My Learning Journey in Data Science and Machine Learning",
    excerpt:
      "A look at how learning Python gradually introduced me to data science, machine learning, and intelligent software development.",
    date: "2026-01-08",
    readTime: "4 min read",
    category: "Career",
    content: `
# My Learning Journey in Data Science and Machine Learning

My journey into technology began with learning Python and understanding programming fundamentals.

As I explored more projects, I became interested in data analysis, machine learning, and natural language processing.

Some of the areas I've explored include:

- Python Programming
- Data Analysis
- Machine Learning
- Natural Language Processing
- Full-Stack Development
- Blockchain Development

Every project has taught me something new, and I continue building applications that help strengthen both my problem-solving skills and technical knowledge.
`
  }
];