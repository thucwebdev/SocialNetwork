import { create } from 'zustand';
import api from '../services/api';

const useNotificationStore = create((set) => ({
  notifications: [],
  unreadCount: 0,
  isLoading: false,

  // Get notifications
  getNotifications: async () => {
    try {
      set({ isLoading: true });
      const response = await api.get('/notifications');
      set({ 
        notifications: response.data.notifications, 
        unreadCount: response.data.unreadCount,
        isLoading: false 
      });
      return response.data;
    } catch (error) {
      set({ isLoading: false });
      throw error.response?.data || error;
    }
  },

  // Mark as read
  markAsRead: async (notificationId) => {
    try {
      await api.put(`/notifications/${notificationId}/read`);
      set((state) => ({
        notifications: state.notifications.map(notif => 
          notif._id === notificationId ? { ...notif, read: true } : notif
        ),
        unreadCount: Math.max(0, state.unreadCount - 1)
      }));
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Mark all as read
  markAllAsRead: async () => {
    try {
      await api.put('/notifications/read-all');
      set((state) => ({
        notifications: state.notifications.map(notif => ({ ...notif, read: true })),
        unreadCount: 0
      }));
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Add notification 
  addNotification: (notification) => {
    set((state) => ({
      notifications: [notification, ...state.notifications],
      unreadCount: state.unreadCount + 1
    }));
  }
}));

export default useNotificationStore;
