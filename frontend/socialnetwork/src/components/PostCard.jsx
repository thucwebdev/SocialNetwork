import { useState } from 'react';
import { Link } from 'react-router-dom';
import useAuthStore from '../stores/authStore';
import usePostStore from '../stores/postStore';
import api from '../services/api';

const PostCard = ({ post, onDelete }) => {
  const { user } = useAuthStore();
  const [isLiked, setIsLiked] = useState(
    post.likes?.some(like => like._id === user?._id || like === user?._id)
  );
  const [likesCount, setLikesCount] = useState(post.likes?.length || 0);
  const [commentsCount, setCommentsCount] = useState(post.commentCount || 0);
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState('');

  const handleLike = async () => {
    try {
      const response = await api.post(`/posts/${post._id}/like`);
      setIsLiked(response.data.isLiked);
      setLikesCount(response.data.likesCount);
    } catch (error) {
      console.error('Error liking post:', error);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await api.delete(`/posts/${post._id}`);
        onDelete && onDelete(post._id);
      } catch (error) {
        console.error('Error deleting post:', error);
      }
    }
  };

  const loadComments = async () => {
    if (!showComments) {
      try {
        const response = await api.get(`/posts/${post._id}/comments`);
        setComments(response.data.comments);
      } catch (error) {
        console.error('Error loading comments:', error);
      }
    }
    setShowComments(!showComments);
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    try {
      const response = await api.post(`/posts/${post._id}/comments`, { text: commentText });
      setComments([response.data.comment, ...comments]);
      setCommentsCount(response.data.commentCount || commentsCount + 1);
      setCommentText('');
    } catch (error) {
      console.error('Error posting comment:', error);
    }
  };

  const isOwner = user?._id === post.author?._id;

  return (
    <div className="post-card">
      <div className="post-header">
        <Link to={`/profile/${post.author?.username}`} className="post-author">
          <img src={post.author?.avatar} alt={post.author?.username} className="avatar" />
          <div>
            <p className="author-name">{post.author?.fullName}</p>
            <p className="author-username">@{post.author?.username}</p>
          </div>
        </Link>
        {isOwner && (
          <button onClick={handleDelete} className="btn-delete">
            X
          </button>
        )}
      </div>

      <Link to={`/post/${post._id}`} className="post-content">
        <p className="post-text">{post.text}</p>
        {post.image && <img src={post.image} alt="Post" className="post-image" />}
      </Link>

      <div className="post-stats">
        <span>{likesCount} likes</span>
        <span>{commentsCount} comments</span>
      </div>

      <div className="post-actions">
        <button 
          onClick={handleLike} 
          className={`btn-action ${isLiked ? 'liked' : ''}`}
        >
          {isLiked ? '❤️' : '🤍'} Like
        </button>
        <button onClick={loadComments} className="btn-action">
          💬 Comment
        </button>
        <Link to={`/post/${post._id}`} className="btn-action">
          🔗 View
        </Link>
      </div>

      {showComments && (
        <div className="comments-section">
          <form onSubmit={handleComment} className="comment-form">
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Write a comment..."
              className="comment-input"
            />
            <button type="submit" className="btn-primary">Post</button>
          </form>

          <div className="comments-list">
            {comments.map(comment => (
              <div key={comment._id} className="comment-item">
                <img src={comment.author?.avatar} alt="" className="avatar-small" />
                <div>
                  <p className="comment-author">{comment.author?.username}</p>
                  <p className="comment-text">{comment.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PostCard;
