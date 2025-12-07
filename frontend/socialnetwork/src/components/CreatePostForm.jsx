import { useState } from 'react';
import api from '../services/api';

const CreatePostForm = ({ onPostCreated, parentPost = null }) => {
  const [text, setText] = useState('');
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append('text', text);
      if (image) {
        formData.append('image', image);
      }
      if (parentPost) {
        formData.append('parentPost', parentPost);
      }

      const response = await api.post('/posts', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      setText('');
      setImage(null);
      setImagePreview(null);
      onPostCreated && onPostCreated(response.data.post);
    } catch (error) {
      console.error('Error creating post:', error);
      alert(error.response?.data?.message || 'Failed to create post');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="create-post-form">
      <form onSubmit={handleSubmit}>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={parentPost ? "Write a reply..." : "What's happening?"}
          className="post-textarea"
          maxLength={500}
          disabled={isSubmitting}
        />

        {imagePreview && (
          <div className="image-preview">
            <img src={imagePreview} alt="Preview" />
            <button
              type="button"
              onClick={() => {
                setImage(null);
                setImagePreview(null);
              }}
              className="btn-remove-image"
            >
              ✕
            </button>
          </div>
        )}

        <div className="post-form-actions">
          <label className="btn-icon">
            📷
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              style={{ display: 'none' }}
              disabled={isSubmitting}
            />
          </label>

          <button
            type="submit"
            className="btn-primary"
            disabled={!text.trim() || isSubmitting}
          >
            {isSubmitting ? 'Posting...' : parentPost ? 'Reply' : 'Post'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreatePostForm;
