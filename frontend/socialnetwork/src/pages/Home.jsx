import { useEffect, useState } from 'react';
import CreatePostForm from '../components/CreatePostForm';
import PostCard from '../components/PostCard';
import Sidebar from '../components/Sidebar';
import SuggestedUsers from '../components/SuggestedUsers';
import usePostStore from '../stores/postStore';

const Home = () => {
  const { feedPosts, getFeedPosts, isLoading } = usePostStore();
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    loadFeed();
  }, []);

  useEffect(() => {
    setPosts(feedPosts);
  }, [feedPosts]);

  const loadFeed = async () => {
    try {
      await getFeedPosts();
    } catch (error) {
      console.error('Error loading feed:', error);
    }
  };

  const handlePostCreated = (newPost) => {
    setPosts([newPost, ...posts]);
  };

  const handlePostDeleted = (postId) => {
    setPosts(posts.filter(p => p._id !== postId));
  };

  return (
    <div className="page-container">
      <Sidebar />
      
      <main className="main-content">
        <div className="page-header">
          <h1>Home</h1>
        </div>

        <CreatePostForm onPostCreated={handlePostCreated} />

        {isLoading && posts.length === 0 ? (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Loading feed...</p>
          </div>
        ) : posts.length === 0 ? (
          <div className="empty-state">
            <p>No posts yet. Follow some users to see their posts here!</p>
          </div>
        ) : (
          <div className="posts-container">
            {posts.map(post => (
              <PostCard key={post._id} post={post} onDelete={handlePostDeleted} />
            ))}
          </div>
        )}
      </main>

      <aside className="right-sidebar">
        <SuggestedUsers />
      </aside>
    </div>
  );
};

export default Home;
