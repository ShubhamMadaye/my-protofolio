import { NextResponse } from 'next/server';

export const revalidate = 3600;

export async function GET() {
  try {
    const [userRes, reposRes] = await Promise.all([
      fetch('https://api.github.com/users/ShubhamMadaye', {
        next: { revalidate: 3600 },
        headers: { Accept: 'application/vnd.github+json' },
      }),
      fetch('https://api.github.com/users/ShubhamMadaye/repos?per_page=100&sort=updated', {
        next: { revalidate: 3600 },
        headers: { Accept: 'application/vnd.github+json' },
      }),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return NextResponse.json({ error: 'GitHub API unavailable' }, { status: 502 });
    }

    const user = await userRes.json();
    const repos = (await reposRes.json()) as Array<{
      stargazers_count?: number;
      language?: string | null;
      fork?: boolean;
    }>;

    const totalStars = repos.reduce((sum, r) => sum + (r.stargazers_count ?? 0), 0);
    const languages = Array.from(
      new Set(repos.map((r) => r.language).filter((l): l is string => Boolean(l)))
    ).slice(0, 3);

    return NextResponse.json({
      publicRepos: user.public_repos ?? repos.length,
      followers: user.followers ?? 0,
      totalStars,
      languages: languages.length > 0 ? languages.join(' / ') : 'Python / TS',
    });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch GitHub stats' }, { status: 500 });
  }
}
