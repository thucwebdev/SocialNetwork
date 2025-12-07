import { Link } from 'react-router-dom';
import useAuthStore from '../stores/authStore';

const Sidebar = () => {
  const { user } = useAuthStore();

  return (
    <aside className="sidebar">
      <div className="sidebar-section">
        <h3>Quick Links</h3>
        <Link to="/" className="sidebar-link">
          <span>🏠</span> Home
        </Link>
        <Link to="/explore" className="sidebar-link">
          <span>🔍</span> Explore
        </Link>
        <Link to="/notifications" className="sidebar-link">
          <span>🔔</span> Notifications
        </Link>
        {user && (
          <Link to={`/profile/${user.username}`} className="sidebar-link">
            <span>👤</span> Profile
          </Link>
        )}
      </div>

      <div className="sidebar-section">
        <h3>Trending Topics</h3>
        <div className="trending-item">
          <p className="trending-tag">#WebDevelopment</p>
          <p className="trending-count">12.5K posts</p>
        </div>
        <div className="trending-item">
          <p className="trending-tag">#React</p>
          <p className="trending-count">8.3K posts</p>
        </div>
        <div className="trending-item">
          <p className="trending-tag">#NodeJS</p>
          <p className="trending-count">6.1K posts</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
