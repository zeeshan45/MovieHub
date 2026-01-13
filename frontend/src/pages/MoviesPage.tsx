import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { useMovieStore } from '../store/movieStore';
import { moviesApi } from '../utils/api';

export default function MoviesPage() {
  const navigate = useNavigate();
  const { logout } = useAuthStore();
  const { movies, currentPage, totalPages, setMovies, setPage } = useMovieStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMovies(1);
  }, []);

  const fetchMovies = async (page: number) => {
    setLoading(true);
    try {
      const data = await moviesApi.getMovies(page, 8);
      setMovies(data.data, data.total, page, data.pageSize);
    } catch (error) {
      console.error('Error fetching movies:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      fetchMovies(newPage);
      setPage(newPage);
    }
  };

  const handleEdit = (movieId: string) => {
    navigate(`/movies/${movieId}/edit`);
  };

  if (loading && movies.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-8 relative overflow-hidden">
      <div className="wave-pattern" />
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8 md:mb-12">
          <div className="flex items-center gap-4">
            <h1 className="text-4xl md:text-5xl font-bold text-white">My movies</h1>
            <button
              onClick={() => navigate('/movies/new')}
              className="w-10 h-10 bg-accent-green rounded-full flex items-center justify-center hover:bg-green-600 transition-colors"
            >
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
            </button>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-white hover:text-accent-green transition-colors"
          >
            <span className="hidden md:inline">Logout</span>
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>

        {/* Movies Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-8">
          {movies.length === 0 && !loading ? (
            <div className="col-span-full text-center text-gray-400 py-12">
              <p className="text-xl mb-4">No movies yet</p>
              <button
                onClick={() => navigate('/movies/new')}
                className="bg-accent-green text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors"
              >
                Create your first movie
              </button>
            </div>
          ) : (
            movies.map((movie) => (
              <div
                key={movie.id}
                className="cursor-pointer group"
                onClick={() => handleEdit(movie.id)}
              >
                <div className="bg-primary-teal rounded-lg overflow-hidden mb-3 aspect-[2/3] relative">
                  {movie.poster ? (
                    <img
                      src={movie.poster}
                      alt={movie.title}
                      className="w-full h-full object-cover group-hover:opacity-80 transition-opacity"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-primary-dark">
                      <svg
                        className="w-16 h-16 text-gray-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z"
                        />
                      </svg>
                    </div>
                  )}
                </div>
                <h3 className="text-white font-semibold text-lg">{movie.title}</h3>
                <p className="text-gray-400">{movie.publishingYear}</p>
              </div>
            ))
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-4 mt-8">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="text-white px-4 py-2 disabled:opacity-50 disabled:cursor-not-allowed hover:text-accent-green transition-colors"
            >
              Prev
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => handlePageChange(page)}
                className={`px-4 py-2 rounded-lg ${
                  currentPage === page
                    ? 'bg-accent-green text-white'
                    : 'text-white hover:text-accent-green'
                } transition-colors`}
              >
                {page}
              </button>
            ))}
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="text-white px-4 py-2 disabled:opacity-50 disabled:cursor-not-allowed hover:text-accent-green transition-colors"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

