import { useCallback, useEffect, useState } from 'react';
import { userApi } from '../api/endpoints.js';
import { getErrorMessage, normalizeTask, toList } from '../utils/helpers.js';

export default function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setError('');
    try {
      const res = await userApi.getTasks();
      setTasks(toList(res.data?.data, 'tasks').map(normalizeTask));
    } catch (err) {
      setError(getErrorMessage(err, 'Could not load your tasks.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const add = useCallback(
    async (payload) => {
      await userApi.createTask(payload);
      await load();
    },
    [load]
  );

  const setStatus = useCallback(async (id, status) => {
    await userApi.updateTaskStatus(id, status);
    setTasks((list) => list.map((t) => (t.id === id ? { ...t, status } : t)));
  }, []);

  const remove = useCallback(async (id) => {
    await userApi.deleteTask(id);
    setTasks((list) => list.filter((t) => t.id !== id));
  }, []);

  return { tasks, loading, error, reload: load, add, setStatus, remove };
}
