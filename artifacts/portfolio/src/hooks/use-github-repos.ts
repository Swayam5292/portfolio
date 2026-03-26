import { useQuery } from "@tanstack/react-query";

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  language: string | null;
  topics: string[];
  updated_at: string;
}

export function useGitHubRepos(username: string) {
  return useQuery({
    queryKey: ["github-repos", username],
    queryFn: async (): Promise<GitHubRepo[]> => {
      const res = await fetch(
        `https://api.github.com/users/${username}/repos?sort=updated&per_page=10`
      );
      if (!res.ok) {
        throw new Error("Failed to fetch GitHub repositories");
      }
      const data = await res.json();
      return data;
    },
    staleTime: 1000 * 60 * 60, // 1 hour
  });
}
