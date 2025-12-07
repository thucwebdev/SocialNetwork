import { useEffect, useState } from 'react';
import PostCard from '../components/PostCard';
import Sidebar from '../components/Sidebar';
import api from '../services/api';

const Explore = () => {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadExplorePosts();
  }, []);

  const loadExplorePosts = async () => {
    try {
      const response = await api.get('/posts/explore');
      setPosts(response.data.posts);
    } catch (error) {
      console.error('Error loading explore posts:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePostDeleted = (postId) => {
    setPosts(posts.filter(p => p._id !== postId));
  };

  return (
    <div className="page-container">
      <Sidebar />
      
      <main className="main-content">
        <div className="page-header">
          <h1>Explore</h1>
          <p>Discover what's happening</p>
        </div>

        {isLoading ? (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Loading posts...</p>
          </div>
        ) : posts.length === 0 ? (
          <div className="empty-state">
            <p>No posts yet.</p>
          </div>
        ) : (
          <div className="posts-container">
            {posts.map(post => (
              <PostCard key={post._id} post={post} onDelete={handlePostDeleted} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Explore;
