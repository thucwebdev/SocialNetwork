import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import useNotificationStore from '../stores/notificationStore';

const Notifications = () => {
  const { notifications, getNotifications, markAsRead, markAllAsRead, isLoading } = useNotificationStore();

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    try {
      await getNotifications();
    } catch (error) {
      console.error('Error loading notifications:', error);
    }
  };

  const handleMarkAsRead = async (notificationId) => {
    try {
      await markAsRead(notificationId);
    } catch (error) {
      console.error('Error marking as read:', error);
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      await markAllAsRead();
    } catch (error) {
      console.error('Error marking all as read:', error);
    }
  };

  const getNotificationText = (notification) => {
    switch (notification.type) {
      case 'follow':
        return 'started following you';
      case 'like':
        return 'liked your post';
      case 'comment':
        return 'commented on your post';
      case 'reply':
        return 'replied to your post';
      default:
        return 'interacted with you';
    }
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'follow': return '👤';
      case 'like': return '❤️';
      case 'comment': return '💬';
      case 'reply': return '↩️';
      default: return '🔔';
    }
  };

  return (
    <div className="page-container">
      <Sidebar />
      
      <main className="main-content">
        <div className="page-header">
          <h1>Notifications</h1>
          {notifications.length > 0 && (
            <button onClick={handleMarkAllAsRead} className="btn-secondary">
              Mark all as read
            </button>
          )}
        </div>

        {isLoading ? (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Loading notifications...</p>
          </div>
        ) : notifications.length === 0 ? (
          <div className="empty-state">
            <p>No notifications yet</p>
          </div>
        ) : (
          <div className="notifications-container">
            {notifications.map(notification => (
              <div
                key={notification._id}
                className={`notification-item ${notification.read ? 'read' : 'unread'}`}
                onClick={() => !notification.read && handleMarkAsRead(notification._id)}
              >
                <span className="notification-icon">
                  {getNotificationIcon(notification.type)}
                </span>
                
                <div className="notification-content">
                  <Link to={`/profile/${notification.sender?.username}`} className="notification-sender">
                    <img src={notification.sender?.avatar} alt="" className="avatar-small" />
                    <strong>{notification.sender?.fullName}</strong>
                  </Link>
                  
                  <p className="notification-text">
                    {getNotificationText(notification)}
                  </p>

                  {notification.post && (
                    <Link to={`/post/${notification.post._id}`} className="notification-post">
                      "{notification.post.text?.substring(0, 50)}..."
                    </Link>
                  )}

                  <span className="notification-time">
                    {new Date(notification.createdAt).toLocaleString()}
                  </span>
                </div>

                {!notification.read && <div className="notification-dot"></div>}
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Notifications;
