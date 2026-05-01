import { useState, useEffect } from 'react';
import API from '../utils/api';

export default function useUser() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initUser = async () => {
      try {
        const userData = localStorage.getItem('userData');
        if (userData) {
          setUser(JSON.parse(userData));
          return;
        }

        const token = localStorage.getItem('token');
        if (!token) {
          setUser({});
          return;
        }

        const res = await API.get('/verify-token');
        setUser(res.data.user || {});
      } catch (error) {
        console.error('Failed to initialize user data:', error);
        setUser({});
      } finally {
        setLoading(false);
      }
    };

    initUser();
  }, []);

  return { user, loading };
}
