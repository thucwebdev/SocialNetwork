import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { io } from 'socket.io-client';
import useAuthStore from './stores/authStore';
import useNotificationStore from './stores/notificationStore';

// Components
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import Explore from './pages/Explore';
import Profile from './pages/Profile';
import PostDetail from './pages/PostDetail';
import Notifications from './pages/Notifications';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
let socket = null;

function App() {
  const { user, isAuthenticated, getCurrentUser } = useAuthStore();
  const { addNotification, getNotifications } = useNotificationStore();

  useEffect(() => {
    // Check if user is logged in
    const checkAuth = async () => {
      try {
        await getCurrentUser();
      } catch (error) {
        console.log('Not authenticated');
      }
    };

    checkAuth();
  }, []);

  // Socket.IO setup and load notifications
  useEffect(() => {
    if (isAuthenticated && user) {
      // Load notifications first
      getNotifications().catch(error => {
        console.error('Error loading notifications:', error);
      });

      // Connect to Socket.IO
      socket = io(API_URL, {
        withCredentials: true
      });

      socket.on('connect', () => {
        console.log('Connected to Socket.IO');
        socket.emit('join', user._id);
      });

      socket.on('newNotification', (notification) => {
        addNotification(notification);
        // Optional: Show toast notification
      });

      socket.on('disconnect', () => {
        console.log('Disconnected from Socket.IO');
      });

      return () => {
        socket.disconnect();
      };
    }
  }, [isAuthenticated, user]);

  return (
    <Router>
      {isAuthenticated && <Navbar />}
      
      <div className="app-container">
        <Routes>
          {/* Public routes */}
          <Route
            path="/login"
            element={isAuthenticated ? <Navigate to="/" /> : <Login />}
          />
          <Route
            path="/register"
            element={isAuthenticated ? <Navigate to="/" /> : <Register />}
          />

          {/* Protected routes */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />
          <Route
            path="/explore"
            element={
              <ProtectedRoute>
                <Explore />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile/:username"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/post/:postId"
            element={
              <ProtectedRoute>
                <PostDetail />
              </ProtectedRoute>
            }
          />
          <Route
            path="/notifications"
            element={
              <ProtectedRoute>
                <Notifications />
              </ProtectedRoute>
            }
          />

          {/* Catch all */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
