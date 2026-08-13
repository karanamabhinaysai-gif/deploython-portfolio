import { useState, useEffect } from 'react';

export function useGithub(username = 'karanamabhinaysai-gif', maxRepos = 6) {
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchGithubData() {
      if (!username) {
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        // Fetch profile and repos in parallel
        const [profileRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`),
          fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=12`)
        ]);

        if (!profileRes.ok) {
          if (profileRes.status === 404) {
            throw new Error(`GitHub user "${username}" was not found.`);
          } else if (profileRes.status === 403) {
            throw new Error('GitHub API rate limit exceeded. Public data will be available shortly.');
          } else {
            throw new Error(`GitHub API returned status ${profileRes.status}`);
          }
        }

        const profileData = await profileRes.json();
        let reposData = [];

        if (reposRes.ok) {
          const allRepos = await reposRes.json();
          // Filter out forks if preferred, or show non-archived top repos
          reposData = Array.isArray(allRepos)
            ? allRepos
                .filter(repo => !repo.fork)
                .slice(0, maxRepos)
            : [];
          
          // If all were forks or no non-forks, fallback to all repos up to maxRepos
          if (reposData.length === 0 && Array.isArray(allRepos) && allRepos.length > 0) {
            reposData = allRepos.slice(0, maxRepos);
          }
        }

        if (isMounted) {
          setProfile(profileData);
          setRepos(reposData);
          setLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          console.warn('GitHub API Fetch Note:', err.message);
          setError(err.message);
          setLoading(false);
        }
      }
    }

    fetchGithubData();

    return () => {
      isMounted = false;
    };
  }, [username, maxRepos]);

  return { profile, repos, loading, error };
}
