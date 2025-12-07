import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../stores/authStore';
import useNotificationStore from '../stores/notificationStore';

const Navbar = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const { unreadCount } = useNotificationStore();

  const handleLogout = async () => {
    if (window.confirm('Bạn có chắc chắn muốn đăng xuất?')) {
      await logout();
      navigate('/login');
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <h2>ThreadNet</h2>
        </Link>

        {user && (
          <div className="navbar-menu">
            <Link to="/" className="navbar-link">
              <span>🏠</span> Home
            </Link>
            <Link to="/explore" className="navbar-link">
              <span>🔍</span> Explore
            </Link>
            <Link to="/notifications" className="navbar-link">
              <span>🔔</span> Notifications
              {unreadCount > 0 && <span className="badge">{unreadCount}</span>}
            </Link>
            <Link to={`/profile/${user.username}`} className="navbar-link">
              <img src={user.avatar} alt={user.username} className="navbar-avatar" />
            </Link>
            <button onClick={handleLogout} className="btn-logout">
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
