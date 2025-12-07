import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import useAuthStore from '../stores/authStore';

const SuggestedUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user: currentUser } = useAuthStore();

  useEffect(() => {
    loadSuggestedUsers();
  }, []);

  const loadSuggestedUsers = async () => {
    try {
      const response = await api.get('/users/suggested/users');
      setUsers(response.data.users);
    } catch (error) {
      console.error('Error loading suggested users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFollow = async (userId) => {
    try {
      await api.post(`/users/${userId}/follow`);
      // Remove from suggested list
      setUsers(users.filter(u => u._id !== userId));
    } catch (error) {
      console.error('Error following user:', error);
    }
  };

  if (loading) return <div className="suggested-users">Loading...</div>;
  if (users.length === 0) return null;

  return (
    <div className="suggested-users">
      <h3>Suggested Users</h3>
      <div className="users-list">
        {users.map(user => (
          <div key={user._id} className="user-item">
            <Link to={`/profile/${user.username}`} className="user-info">
              <img src={user.avatar} alt={user.username} className="avatar" />
              <div>
                <p className="user-name">{user.fullName}</p>
                <p className="user-username">@{user.username}</p>
              </div>
            </Link>
            <button
              onClick={() => handleFollow(user._id)}
              className="btn-follow"
            >
              Follow
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SuggestedUsers;
