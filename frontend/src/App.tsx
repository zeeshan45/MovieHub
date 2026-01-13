import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useAuthStore } from './store/authStore';
import LoginPage from './pages/LoginPage';
import MoviesPage from './pages/MoviesPage';
import NewMoviePage from './pages/NewMoviePage';
import EditMoviePage from './pages/EditMoviePage';
import PrivateRoute from './components/PrivateRoute';

function App() {
  const { initializeAuth } = useAuthStore();

  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/movies"
          element={
            <PrivateRoute>
              <MoviesPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/movies/new"
          element={
            <PrivateRoute>
              <NewMoviePage />
            </PrivateRoute>
          }
        />
        <Route
          path="/movies/:id/edit"
          element={
            <PrivateRoute>
              <EditMoviePage />
            </PrivateRoute>
          }
        />
        <Route path="/" element={<Navigate to="/movies" replace />} />
      </Routes>
    </Router>
  );
}

export default App;

