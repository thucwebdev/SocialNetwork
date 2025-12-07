const Post = require('../model/Post');
const User = require('../model/User');
const Notification = require('../model/Notification');
const { uploadToCloudinary } = require('../config/cloudinary');

// @desc    Create a new post
// @route   POST /api/posts
// @access  Private
const createPost = async (req, res, next) => {
  try {
    const { text, parentPost } = req.body;
    let imageUrl = null;
    
    if (req.file) {
      const result = await uploadToCloudinary(req.file, 'socialnetwork/posts');
      imageUrl = result.secure_url;
    }
   
    let isReply = false;
    if (parentPost) {
      const parent = await Post.findById(parentPost);
      if (!parent) {
        return res.status(404).json({ message: 'Parent post not found' });
      }
      isReply = true;


      if (parent.author.toString() !== req.user._id.toString()) {
        await Notification.create({
          recipient: parent.author,
          sender: req.user._id,
          type: 'reply',
          post: parent._id
        });
      }
    }

    const post = await Post.create({
      author: req.user._id,
      text,
      image: imageUrl,
      parentPost: parentPost || null,
      isReply
    });

    const populatedPost = await Post.findById(post._id)
      .populate('author', 'username avatar fullName');

    res.status(201).json({
      message: 'Post created successfully',
      post: populatedPost
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all posts (explore feed)
// @route   GET /api/posts/explore
// @access  Public
const getExplorePosts = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const posts = await Post.find({ isReply: false })
      .populate('author', 'username avatar fullName')
      .populate('commentCount')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Post.countDocuments({ isReply: false });

    res.json({
      posts,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get feed posts (from following users)
// @route   GET /api/posts/feed
// @access  Private
const getFeedPosts = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const currentUser = await User.findById(req.user._id);
    const followingIds = [...currentUser.following, req.user._id];

    const posts = await Post.find({ 
      author: { $in: followingIds },
      isReply: false
    })
      .populate('author', 'username avatar fullName')
      .populate('commentCount')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Post.countDocuments({ 
      author: { $in: followingIds },
      isReply: false
    });

    res.json({
      posts,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single post with replies
// @route   GET /api/posts/:postId
// @access  Public
const getPost = async (req, res, next) => {
  try {
    const { postId } = req.params;

    const post = await Post.findById(postId)
      .populate('author', 'username avatar fullName')
      .populate('commentCount');

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }
  
    const replies = await Post.find({ parentPost: postId })
      .populate('author', 'username avatar fullName')
      .sort({ createdAt: 1 });

    res.json({ post, replies });
  } catch (error) {
    next(error);
  }
};

// @desc    Update post
// @route   PUT /api/posts/:postId
// @access  Private
const updatePost = async (req, res, next) => {
  try {
    const { postId } = req.params;
    const { text } = req.body;

    const post = await Post.findById(postId);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

   
    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this post' });
    }

    post.text = text || post.text;

    if (req.file) {
      const result = await uploadToCloudinary(req.file, 'socialnetwork/posts');
      post.image = result.secure_url;
    }

    await post.save();

    const updatedPost = await Post.findById(post._id)
      .populate('author', 'username avatar fullName');

    res.json({
      message: 'Post updated successfully',
      post: updatedPost
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete post
// @route   DELETE /api/posts/:postId
// @access  Private
const deletePost = async (req, res, next) => {
  try {
    const { postId } = req.params;

    const post = await Post.findById(postId);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }
  
    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this post' });
    }

    await Post.deleteMany({ parentPost: postId });
 
    await post.deleteOne();

    res.json({ message: 'Post deleted successfully' });
  } catch (error) {
    next(error);
  }
};

// @desc    Like/Unlike post
// @route   POST /api/posts/:postId/like
// @access  Private
const toggleLike = async (req, res, next) => {
  try {
    const { postId } = req.params;

    const post = await Post.findById(postId);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const isLiked = post.likes.includes(req.user._id);

    if (isLiked) {
     
      post.likes = post.likes.filter(
        id => id.toString() !== req.user._id.toString()
      );
    } else {
 
      post.likes.push(req.user._id);
 
      if (post.author.toString() !== req.user._id.toString()) {
        await Notification.create({
          recipient: post.author,
          sender: req.user._id,
          type: 'like',
          post: postId
        });
      }
    }

    await post.save();

    res.json({
      message: isLiked ? 'Post unliked' : 'Post liked',
      isLiked: !isLiked,
      likesCount: post.likes.length
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createPost,
  getExplorePosts,
  getFeedPosts,
  getPost,
  updatePost,
  deletePost,
  toggleLike
};
