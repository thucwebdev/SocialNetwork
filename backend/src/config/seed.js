require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../model/User');
const Post = require('../model/Post');
const Comment = require('../model/Comment');
const Notification = require('../model/Notification');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected');
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data
    console.log('Clearing existing data...');
    await User.deleteMany({});
    await Post.deleteMany({});
    await Comment.deleteMany({});
    await Notification.deleteMany({});

    // Create users
    console.log('Creating users...');
    const users = await User.create([
      {
        username: 'johndoe',
        email: 'john@example.com',
        password: 'password123',
        fullName: 'John Doe',
        bio: 'Software developer and tech enthusiast',
        avatar: 'https://i.pravatar.cc/150?img=1'
      },
      {
        username: 'janedoe',
        email: 'jane@example.com',
        password: 'password123',
        fullName: 'Jane Doe',
        bio: 'Designer & creative thinker',
        avatar: 'https://i.pravatar.cc/150?img=5'
      },
      {
        username: 'bobsmith',
        email: 'bob@example.com',
        password: 'password123',
        fullName: 'Bob Smith',
        bio: 'Entrepreneur | Coffee lover ☕',
        avatar: 'https://i.pravatar.cc/150?img=12'
      },
      {
        username: 'alicewonder',
        email: 'alice@example.com',
        password: 'password123',
        fullName: 'Alice Wonder',
        bio: 'Travel blogger & photographer 📸',
        avatar: 'https://i.pravatar.cc/150?img=20'
      },
      {
        username: 'charliebrown',
        email: 'charlie@example.com',
        password: 'password123',
        fullName: 'Charlie Brown',
        bio: 'Fitness coach | Living healthy 💪',
        avatar: 'https://i.pravatar.cc/150?img=33'
      }
    ]);

    console.log(`Created ${users.length} users`);

    console.log('Creating follow relationships...');
    users[0].following.push(users[1]._id, users[2]._id, users[3]._id);
    users[0].followers.push(users[1]._id, users[4]._id);
    
    users[1].following.push(users[0]._id, users[2]._id);
    users[1].followers.push(users[0]._id, users[2]._id, users[3]._id);
    
    users[2].following.push(users[1]._id);
    users[2].followers.push(users[0]._id, users[1]._id, users[3]._id);
    
    users[3].following.push(users[1]._id, users[2]._id);
    users[3].followers.push(users[0]._id);
    
    users[4].following.push(users[0]._id);
    users[4].followers.push();

    await Promise.all(users.map(user => user.save()));

    // Create posts
    console.log('Creating posts...');
    const posts = await Post.create([
      {
        author: users[0]._id,
        text: 'Just launched my new project! Check it out and let me know what you think. 🚀',
        likes: [users[1]._id, users[2]._id]
      },
      {
        author: users[1]._id,
        text: 'Beautiful sunset today! Nature never disappoints. 🌅',
        likes: [users[0]._id, users[2]._id, users[3]._id]
      },
      {
        author: users[2]._id,
        text: 'Coffee and code - the perfect combination for a productive morning! ☕💻',
        likes: [users[0]._id, users[1]._id]
      },
      {
        author: users[3]._id,
        text: 'Exploring the streets of Tokyo. This city is incredible! 🇯🇵',
        likes: [users[1]._id]
      },
      {
        author: users[0]._id,
        text: 'Learning new technologies every day. The journey never stops! 📚',
        likes: [users[4]._id]
      },
      {
        author: users[4]._id,
        text: 'Morning workout complete! Feeling energized and ready for the day! 💪',
        likes: [users[0]._id]
      },
      {
        author: users[1]._id,
        text: 'Working on a new design concept. Excited to share it soon! 🎨',
        likes: [users[0]._id, users[2]._id]
      },
      {
        author: users[2]._id,
        text: 'Sometimes the best ideas come when you least expect them. Stay curious! 💡',
        likes: []
      }
    ]);

    console.log(`Created ${posts.length} posts`);

    // Create replies (thread posts)
    console.log('Creating replies...');
    const replies = await Post.create([
      {
        author: users[1]._id,
        text: 'This looks amazing! Congratulations! 🎉',
        parentPost: posts[0]._id,
        isReply: true,
        likes: [users[0]._id]
      },
      {
        author: users[2]._id,
        text: 'Well done! Can\'t wait to try it out!',
        parentPost: posts[0]._id,
        isReply: true,
        likes: []
      }
    ]);

    console.log(`Created ${replies.length} replies`);

    // Create comments
    console.log('Creating comments...');
    const comments = await Comment.create([
      {
        post: posts[0]._id,
        author: users[1]._id,
        text: 'Great work! Very impressive!',
        likes: [users[0]._id]
      },
      {
        post: posts[1]._id,
        author: users[0]._id,
        text: 'Stunning photo! Where was this taken?',
        likes: [users[1]._id]
      },
      {
        post: posts[1]._id,
        author: users[1]._id,
        text: 'At the beach near my hometown!',
        parentComment: null,
        likes: []
      },
      {
        post: posts[2]._id,
        author: users[1]._id,
        text: 'The best combo indeed!',
        likes: [users[2]._id]
      },
      {
        post: posts[4]._id,
        author: users[1]._id,
        text: 'What are you learning right now?',
        likes: []
      }
    ]);

    console.log(`Created ${comments.length} comments`);

    // Create notifications
    console.log('Creating notifications...');
    const notifications = await Notification.create([
      {
        recipient: users[0]._id,
        sender: users[1]._id,
        type: 'follow'
      },
      {
        recipient: users[0]._id,
        sender: users[1]._id,
        type: 'like',
        post: posts[0]._id
      },
      {
        recipient: users[0]._id,
        sender: users[1]._id,
        type: 'comment',
        post: posts[0]._id,
        comment: comments[0]._id
      },
      {
        recipient: users[1]._id,
        sender: users[0]._id,
        type: 'follow'
      },
      {
        recipient: users[1]._id,
        sender: users[0]._id,
        type: 'like',
        post: posts[1]._id
      }
    ]);

    console.log(`Created ${notifications.length} notifications`);

    console.log('\n✅ Database seeded successfully!');
    console.log('\nSample credentials:');
    console.log('Email: john@example.com | Password: password123');
    console.log('Email: jane@example.com | Password: password123');
    console.log('Email: bob@example.com | Password: password123');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedData();
