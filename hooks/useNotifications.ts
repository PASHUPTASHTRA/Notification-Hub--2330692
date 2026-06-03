import { useState, useEffect, useCallback } from 'react';
import { notificationApi } from '@/services/notificationApi';
import { Notification, NotificationType } from '@/types/notification';

export const useNotifications = (initialLimit: number = 10, initialType: NotificationType = '') => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(initialLimit);
  const [notificationType, setNotificationType] = useState<NotificationType>(initialType);
  const [total, setTotal] = useState(0);
  const [viewedNotifications, setViewedNotifications] = useState<Set<string>>(new Set());
  const [usingMockData, setUsingMockData] = useState(false);

  // Load viewed notifications from localStorage
  useEffect(() => {
    const storedViewed = localStorage.getItem('viewedNotifications');
    if (storedViewed) {
      setViewedNotifications(new Set(JSON.parse(storedViewed)));
    }
  }, []);

  // Save viewed notifications to localStorage
  const markAsViewed = useCallback((notificationId: string) => {
    setViewedNotifications(prev => {
      const newViewed = new Set(prev);
      newViewed.add(notificationId);
      localStorage.setItem('viewedNotifications', JSON.stringify([...newViewed]));
      return newViewed;
    });
  }, []);

  const fetchNotifications = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await notificationApi.getNotifications(page, limit, notificationType);
      setNotifications(data.notifications || []);
      setTotal(data.total || data.notifications?.length || 0);
      setUsingMockData(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch notifications');
      setNotifications([]);
      setUsingMockData(true);
    } finally {
      setLoading(false);
    }
  }, [page, limit, notificationType]);

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  return {
    notifications,
    loading,
    error,
    page,
    limit,
    notificationType,
    total,
    viewedNotifications,
    usingMockData,
    markAsViewed,
    setPage,
    setLimit,
    setNotificationType,
    refetch: fetchNotifications,
  };
};