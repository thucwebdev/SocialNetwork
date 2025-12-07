import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import CreatePostForm from '../components/CreatePostForm';
import PostCard from '../components/PostCard';
import Sidebar from '../components/Sidebar';
import api from '../services/api';

const PostDetail = () => {
  const { postId } = useParams();
  const [post, setPost] = useState(null);
  const [replies, setReplies] = useState([]);
  const [comments, setComments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadPost();
    loadComments();
  }, [postId]);

  const loadPost = async () => {
    try {
      const response = await api.get(`/posts/${postId}`);
      setPost(response.data.post);
      setReplies(response.data.replies || []);
    } catch (error) {
      console.error('Error loading post:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const loadComments = async () => {
    try {
      const response = await api.get(`/posts/${postId}/comments`);
      setComments(response.data.comments);
    } catch (error) {
      console.error('Error loading comments:', error);
    }
  };

  const handleReplyCreated = (newReply) => {
    setReplies([...replies, newReply]);
  };

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading post...</p>
      </div>
    );
  }

  if (!post) {
    return <div className="error-container">Post not found</div>;
  }

  return (
    <div className="page-container">
      <Sidebar />
      
      <main className="main-content">
        <div className="page-header">
          <Link to="/" className="back-button">← Back</Link>
          <h1>Post</h1>
        </div>

        <PostCard post={post} />

        <div className="reply-section">
          <h3>Reply to this thread</h3>
          <CreatePostForm 
            parentPost={postId} 
            onPostCreated={handleReplyCreated} 
          />
        </div>

        {replies.length > 0 && (
          <div className="replies-section">
            <h3>Replies</h3>
            {replies.map(reply => (
              <PostCard key={reply._id} post={reply} />
            ))}
          </div>
        )}

        {comments.length > 0 && (
          <div className="comments-section">
            <h3>Comments</h3>
            {comments.map(comment => (
              <div key={comment._id} className="comment-card">
                <Link to={`/profile/${comment.author?.username}`} className="comment-author">
                  <img src={comment.author?.avatar} alt="" className="avatar-small" />
                  <strong>{comment.author?.username}</strong>
                </Link>
                <p className="comment-text">{comment.text}</p>
                <div className="comment-footer">
                  <span>{comment.likes?.length || 0} likes</span>
                  {comment.replies?.length > 0 && (
                    <span>{comment.replies.length} replies</span>
                  )}
                </div>
                
                {comment.replies?.map(reply => (
                  <div key={reply._id} className="comment-reply">
                    <Link to={`/profile/${reply.author?.username}`}>
                      <img src={reply.author?.avatar} alt="" className="avatar-tiny" />
                      <strong>{reply.author?.username}</strong>
                    </Link>
                    <p>{reply.text}</p>
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default PostDetail;
