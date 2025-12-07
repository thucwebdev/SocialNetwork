import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import PostCard from '../components/PostCard';
import Sidebar from '../components/Sidebar';
import useAuthStore from '../stores/authStore';
import api from '../services/api';

const Profile = () => {
  const { username } = useParams();
  const { user: currentUser } = useAuthStore();
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFollowing, setIsFollowing] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({ fullName: '', bio: '' });

  useEffect(() => {
    loadProfile();
  }, [username]);

  const loadProfile = async () => {
    try {
      const response = await api.get(`/users/${username}`);
      setProfile(response.data.user);
      setPosts(response.data.posts);
      setIsFollowing(response.data.user.followers.some(
        f => f._id === currentUser?._id || f === currentUser?._id
      ));
      setEditData({
        fullName: response.data.user.fullName,
        bio: response.data.user.bio
      });
    } catch (error) {
      console.error('Error loading profile:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFollow = async () => {
    try {
      const response = await api.post(`/users/${profile._id}/follow`);
      setIsFollowing(response.data.isFollowing);
      // Update followers count
      setProfile({
        ...profile,
        followersCount: isFollowing ? profile.followersCount - 1 : profile.followersCount + 1
      });
    } catch (error) {
      console.error('Error following user:', error);
    }
  };

  const handleAvatarUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('avatar', file);

    try {
      const response = await api.post('/users/avatar', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setProfile({ ...profile, avatar: response.data.avatar });
    } catch (error) {
      console.error('Error uploading avatar:', error);
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      const response = await api.put('/users/profile', editData);
      setProfile({ ...profile, ...response.data.user });
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading profile...</p>
      </div>
    );
  }

  if (!profile) {
    return <div className="error-container">User not found</div>;
  }

  const isOwnProfile = currentUser?.username === username;

  return (
    <div className="page-container">
      <Sidebar />
      
      <main className="main-content">
        <div className="profile-header">
          {profile.coverImage && (
            <img src={profile.coverImage} alt="Cover" className="cover-image" />
          )}
          
          <div className="profile-info">
            <div className="profile-avatar-container">
              <img src={profile.avatar} alt={profile.username} className="profile-avatar" />
              {isOwnProfile && (
                <label className="avatar-upload-btn">
                  📷
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarUpload}
                    style={{ display: 'none' }}
                  />
                </label>
              )}
            </div>

            <div className="profile-details">
              <div className="profile-name-section">
                <h1>{profile.fullName}</h1>
                <p className="profile-username">@{profile.username}</p>
              </div>

              {isOwnProfile ? (
                <button onClick={() => setIsEditing(!isEditing)} className="btn-secondary">
                  {isEditing ? 'Cancel' : 'Edit Profile'}
                </button>
              ) : (
                <button
                  onClick={handleFollow}
                  className={isFollowing ? 'btn-secondary' : 'btn-primary'}
                >
                  {isFollowing ? 'Unfollow' : 'Follow'}
                </button>
              )}
            </div>

            {isEditing ? (
              <form onSubmit={handleUpdateProfile} className="edit-profile-form">
                <input
                  type="text"
                  value={editData.fullName}
                  onChange={(e) => setEditData({ ...editData, fullName: e.target.value })}
                  placeholder="Full Name"
                />
                <textarea
                  value={editData.bio}
                  onChange={(e) => setEditData({ ...editData, bio: e.target.value })}
                  placeholder="Bio"
                  maxLength={200}
                />
                <button type="submit" className="btn-primary">Save Changes</button>
              </form>
            ) : (
              <p className="profile-bio">{profile.bio}</p>
            )}

            <div className="profile-stats">
              <div className="stat">
                <strong>{profile.postsCount || 0}</strong>
                <span>Posts</span>
              </div>
              <div className="stat">
                <strong>{profile.followersCount || 0}</strong>
                <span>Followers</span>
              </div>
              <div className="stat">
                <strong>{profile.followingCount || 0}</strong>
                <span>Following</span>
              </div>
            </div>
          </div>
        </div>

        <div className="profile-posts">
          <h2>Posts</h2>
          {posts.length === 0 ? (
            <div className="empty-state">
              <p>No posts yet</p>
            </div>
          ) : (
            <div className="posts-container">
              {posts.map(post => (
                <PostCard key={post._id} post={post} />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Profile;
