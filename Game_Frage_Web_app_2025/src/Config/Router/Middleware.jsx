import { Navigate, Outlet } from 'react-router-dom';
import { useEffect, useState } from 'react';

const Middleware = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Function to decode JWT token and check expiration
  const isTokenExpired = (token) => {
    try {
      // Decode the JWT token (base64 decode the payload part)
      const payload = JSON.parse(atob(token.split('.')[1]));
      const currentTime = Date.now() / 1000; // Convert to seconds

      // Check if token has expired
      return payload.exp < currentTime;
    } catch (error) {
      // If token is malformed, consider it expired
      return true;
    }
  };

  // Function to clear user data and logout
  const logoutUser = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsAuthenticated(false);
  };

  // Function to check authentication status
  const checkAuth = () => {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    const userRole = JSON.parse(user);
    const role = userRole?.user?.roleNames.map((admin) => (admin === "admin"))


    if (token && user && role) {
      // Check if token is expired
      if (isTokenExpired(token)) {
        // Token is expired, logout user
        logoutUser();
      } else {
        setIsAuthenticated(true);
      }
    } else {
      setIsAuthenticated(false);
    }
  };

  useEffect(() => {
    // Initial auth check
    checkAuth();
    setIsLoading(false);

    // Set up periodic token validation (check every minute)
    const intervalId = setInterval(() => {
      checkAuth();
    }, 60000); // 60000ms = 1 minute

    // Cleanup interval on component unmount
    return () => {
      clearInterval(intervalId);
    };
  }, []);

  // Also check auth when window gains focus (user returns to tab)
  useEffect(() => {
    const handleFocus = () => {
      checkAuth();
    };

    window.addEventListener('focus', handleFocus);

    return () => {
      window.removeEventListener('focus', handleFocus);
    };
  }, []);

  if (isLoading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        fontSize: '18px'
      }}>
        Loading...
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/signin" replace />;
  }

  return <Outlet />;
};

export default Middleware; 