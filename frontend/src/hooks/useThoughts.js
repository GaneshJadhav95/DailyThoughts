import { useCallback, useEffect, useState } from 'react';
import { userApi } from '../api/endpoints.js';
import { getErrorMessage, normalizeThought, toList } from '../utils/helpers.js';

export default function useThoughts() {
  const [thoughts, setThoughts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setError('');
    try {
      const res = await userApi.getThoughts();
      const list = toList(res.data?.data, 'thoughts').map(normalizeThought);
      // pinned first, then newest first
      list.sort((a, b) => {
        if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
        return new Date(b.createdAt || 0) - new Date(a.createdAt || 0) || (b.id || 0) - (a.id || 0);
      });
      setThoughts(list);
    } catch (err) {
      setError(getErrorMessage(err, 'Could not load your thoughts.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const add = useCallback(
    async (payload) => {
      await userApi.createThought(payload);
      await load();
    },
    [load]
  );

  const togglePin = useCallback(
    async (thought) => {
      await userApi.pinThought(thought.id, !thought.pinned);
      await load();
    },
    [load]
  );

  const remove = useCallback(
    async (id) => {
      await userApi.deleteThought(id);
      setThoughts((list) => list.filter((t) => t.id !== id));
    },
    []
  );

  return { thoughts, loading, error, reload: load, add, togglePin, remove };
}
