import { create } from 'zustand';
import api from '../services/api';

const usePostStore = create((set, get) => ({
  posts: [],
  feedPosts: [],
  explorePosts: [],
  currentPost: null,
  isLoading: false,

  // Get feed posts
  getFeedPosts: async (page = 1) => {
    try {
      set({ isLoading: true });
      const response = await api.get(`/posts/feed/timeline?page=${page}`);
      set({ feedPosts: response.data.posts, isLoading: false });
      return response.data;
    } catch (error) {
      set({ isLoading: false });
      throw error.response?.data || error;
    }
  },

  // Get explore posts
  getExplorePosts: async (page = 1) => {
    try {
      set({ isLoading: true });
      const response = await api.get(`/posts/explore?page=${page}`);
      set({ explorePosts: response.data.posts, isLoading: false });
      return response.data;
    } catch (error) {
      set({ isLoading: false });
      throw error.response?.data || error;
    }
  },

  // Get single post
  getPost: async (postId) => {
    try {
      set({ isLoading: true });
      const response = await api.get(`/posts/${postId}`);
      set({ currentPost: response.data, isLoading: false });
      return response.data;
    } catch (error) {
      set({ isLoading: false });
      throw error.response?.data || error;
    }
  },

  // Create post
  createPost: async (formData) => {
    try {
      const response = await api.post('/posts', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      // Add to feed posts if not a reply
      if (!formData.get('parentPost')) {
        set((state) => ({ 
          feedPosts: [response.data.post, ...state.feedPosts] 
        }));
      }
      
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Update post
  updatePost: async (postId, formData) => {
    try {
      const response = await api.put(`/posts/${postId}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      // Update in feed posts
      set((state) => ({
        feedPosts: state.feedPosts.map(post => 
          post._id === postId ? response.data.post : post
        )
      }));
      
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Delete post
  deletePost: async (postId) => {
    try {
      await api.delete(`/posts/${postId}`);
      
      // Remove from feed posts
      set((state) => ({
        feedPosts: state.feedPosts.filter(post => post._id !== postId)
      }));
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Toggle like
  toggleLike: async (postId) => {
    try {
      const response = await api.post(`/posts/${postId}/like`);
      
      // Update in feed posts
      set((state) => ({
        feedPosts: state.feedPosts.map(post => {
          if (post._id === postId) {
            const liked = response.data.isLiked;
            const currentUserId = post.likes.includes(postId); // This is simplified
            
            return {
              ...post,
              likes: liked 
                ? [...post.likes, 'currentUser'] 
                : post.likes.filter(id => id !== 'currentUser')
            };
          }
          return post;
        })
      }));
      
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }
}));

export default usePostStore;
