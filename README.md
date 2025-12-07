# ThreadNet - Full-Stack Social Network Application

A modern, Twitter/Reddit-style social networking platform built with React, Node.js, Express, MongoDB, and Socket.IO.

## 🌟 Features

### Authentication & Security
- User registration and login with JWT
- Access token + Refresh token flow
- HttpOnly cookie storage for tokens
- Password hashing with bcrypt
- Protected routes on both frontend and backend

### User Features
- View and edit user profiles
- Avatar and cover image upload via Cloudinary
- Follow/Unfollow users
- Suggested users to follow
- Profile page with posts, followers, and following counts

### Post & Thread Features
- Create, read, update, and delete posts
- Post text content and images
- Like/Unlike posts
- Comment on posts
- Reply to posts (threaded conversations)
- Home feed (posts from followed users)
- Explore page (all posts)

### Notifications
- Real-time notifications for:
  - New followers
  - Post likes
  - Post comments
  - Post replies
- Unread notification count
- Mark as read functionality

### Real-Time Features (Optional)
- Socket.IO integration for real-time notifications
- 1-on-1 chat messaging
- Typing indicators
- Online status

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Cloudinary** - Image hosting
- **Socket.IO** - Real-time communication
- **Joi** - Validation
- **Multer** - File upload handling

### Frontend
- **React** - UI library
- **Vite** - Build tool
- **React Router** - Routing
- **Zustand** - State management
- **Axios** - HTTP client
- **Socket.IO Client** - Real-time communication

## 📁 Project Structure

```
SocialNetwork/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── cloudinary.js
│   │   │   ├── database.js
│   │   │   └── seed.js
│   │   ├── controller/
│   │   │   ├── authController.js
│   │   │   ├── chatController.js
│   │   │   ├── commentController.js
│   │   │   ├── notificationController.js
│   │   │   ├── postController.js
│   │   │   └── userController.js
│   │   ├── middleware/
│   │   │   ├── auth.js
│   │   │   ├── errorHandler.js
│   │   │   ├── upload.js
│   │   │   └── validation.js
│   │   ├── model/
│   │   │   ├── Comment.js
│   │   │   ├── Conversation.js
│   │   │   ├── Message.js
│   │   │   ├── Notification.js
│   │   │   ├── Post.js
│   │   │   └── User.js
│   │   └── router/
│   │       ├── authRoutes.js
│   │       ├── chatRoutes.js
│   │       ├── commentRoutes.js
│   │       ├── notificationRoutes.js
│   │       ├── postRoutes.js
│   │       └── userRoutes.js
│   ├── .env
│   ├── .env.example
│   ├── index.js
│   └── package.json
│
└── frontend/
    └── socialnetwork/
        ├── src/
        │   ├── components/
        │   │   ├── CreatePostForm.jsx
        │   │   ├── Navbar.jsx
        │   │   ├── PostCard.jsx
        │   │   ├── ProtectedRoute.jsx
        │   │   ├── Sidebar.jsx
        │   │   └── SuggestedUsers.jsx
        │   ├── pages/
        │   │   ├── Explore.jsx
        │   │   ├── Home.jsx
        │   │   ├── Login.jsx
        │   │   ├── Notifications.jsx
        │   │   ├── PostDetail.jsx
        │   │   ├── Profile.jsx
        │   │   └── Register.jsx
        │   ├── services/
        │   │   └── api.js
        │   ├── stores/
        │   │   ├── authStore.js
        │   │   ├── notificationStore.js
        │   │   └── postStore.js
        │   ├── App.jsx
        │   ├── index.css
        │   └── main.jsx
        ├── .env
        ├── .env.example
        ├── package.json
        └── vite.config.js
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- Cloudinary account (for image uploads)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

4. Update the `.env` file with your credentials:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/socialnetwork
JWT_ACCESS_SECRET=your_secret_key
JWT_REFRESH_SECRET=your_refresh_secret_key
JWT_ACCESS_EXPIRY=15m
JWT_REFRESH_EXPIRY=7d
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
FRONTEND_URL=http://localhost:5173
```

5. Seed the database with sample data:
```bash
npm run seed
```

6. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend/socialnetwork
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file:
```bash
cp .env.example .env
```

4. Update the `.env` file:
```env
VITE_API_URL=http://localhost:5000/api
```

5. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## 👤 Demo Credentials

After running the seed script, you can login with:

```
Email: john@example.com
Password: password123

Email: jane@example.com
Password: password123

Email: bob@example.com
Password: password123
```

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/refresh` - Refresh access token
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user

### Users
- `GET /api/users/:username` - Get user profile
- `PUT /api/users/profile` - Update profile
- `POST /api/users/avatar` - Upload avatar
- `POST /api/users/cover` - Upload cover image
- `POST /api/users/:userId/follow` - Follow/Unfollow user
- `GET /api/users/suggested/users` - Get suggested users
- `GET /api/users/search?q=query` - Search users

### Posts
- `POST /api/posts` - Create post
- `GET /api/posts/explore` - Get all posts
- `GET /api/posts/feed/timeline` - Get feed posts
- `GET /api/posts/:postId` - Get single post
- `PUT /api/posts/:postId` - Update post
- `DELETE /api/posts/:postId` - Delete post
- `POST /api/posts/:postId/like` - Like/Unlike post

### Comments
- `POST /api/posts/:postId/comments` - Create comment
- `GET /api/posts/:postId/comments` - Get comments
- `DELETE /api/comments/:commentId` - Delete comment
- `POST /api/comments/:commentId/like` - Like/Unlike comment

### Notifications
- `GET /api/notifications` - Get notifications
- `PUT /api/notifications/:notificationId/read` - Mark as read
- `PUT /api/notifications/read-all` - Mark all as read
- `DELETE /api/notifications/:notificationId` - Delete notification

### Chat (Optional)
- `POST /api/chat/conversations` - Get or create conversation
- `GET /api/chat/conversations` - Get all conversations
- `GET /api/chat/conversations/:id/messages` - Get messages
- `POST /api/chat/conversations/:id/messages` - Send message
- `PUT /api/chat/conversations/:id/read` - Mark messages as read

## 🎨 Features Implementation

### State Management (Zustand)
The app uses Zustand for lightweight state management with three main stores:
- **authStore** - User authentication and profile
- **postStore** - Posts, feed, and explore data
- **notificationStore** - Notifications management

### API Integration
- Axios instance with automatic token refresh
- Request/Response interceptors
- Centralized error handling

### Real-Time Updates
- Socket.IO for real-time notifications
- Live notification updates
- Online status tracking

### Image Upload
- Cloudinary integration
- Image optimization
- Automatic resize and compression

## 🔒 Security Features

- JWT-based authentication
- HttpOnly cookies for token storage
- Password hashing with bcrypt
- Input validation with Joi
- CORS configuration
- Protected API routes
- XSS protection
- Rate limiting ready

## 🎯 Future Enhancements

- [ ] Direct messaging with file sharing
- [ ] Video posts
- [ ] Hashtags and trending topics
- [ ] Bookmarks
- [ ] Advanced search
- [ ] Email notifications
- [ ] Dark mode
- [ ] Mobile app (React Native)
- [ ] Story feature
- [ ] Polls

## 📝 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Built with ❤️ by your development team

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

---

**Happy Coding! 🚀**
