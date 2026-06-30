// Responsabilidad: encapsular useState + useEffect del fetching del feed,
// reutilizable desde cualquier pantalla que necesite posts.

import { useState, useEffect, useCallback } from 'react';
import { fetchCatPosts } from '../../../services/catService';

export default function useCatFeed(initialCount = 12) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadPosts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchCatPosts(initialCount);
      setPosts(data);
    } catch (err) {
      setError('No se pudieron cargar las publicaciones. Intentá nuevamente.');
    } finally {
      setLoading(false);
    }
  }, [initialCount]);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  return { posts, loading, error, reload: loadPosts };
}