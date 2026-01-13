import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { moviesApi } from '../utils/api';
import { Movie } from '../types';

export default function EditMoviePage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { isAuthenticated, initializeAuth } = useAuthStore();
  const [title, setTitle] = useState('');
  const [publishingYear, setPublishingYear] = useState('');
  const [poster, setPoster] = useState<File | null>(null);
  const [posterPreview, setPosterPreview] = useState<string>('');
  const [existingPoster, setExistingPoster] = useState<string>('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      initializeAuth();
      const token = localStorage.getItem('token');
      if (!token && !isAuthenticated) {
        navigate('/login');
        return;
      }
      if (id) {
        fetchMovie();
      }
    }
  }, [id, navigate, isAuthenticated, initializeAuth]);

  const fetchMovie = async () => {
    if (!id) return;
    try {
      const movie: Movie = await moviesApi.getMovie(id);
      setTitle(movie.title);
      setPublishingYear(movie.publishingYear.toString());
      if (movie.poster) {
        setExistingPoster(movie.poster);
        setPosterPreview(movie.poster);
      }
    } catch (err: any) {
      console.error('Error fetching movie:', err);
      if (err.response?.status === 404) {
        navigate('/movies');
      } else {
        setError('Failed to load movie');
      }
    } finally {
      setFetching(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPoster(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPosterPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      setPoster(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPosterPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;
    setError('');
    setLoading(true);

    if (!title.trim() || !publishingYear.trim()) {
      setError('Title and publishing year are required');
      setLoading(false);
      return;
    }

    const year = parseInt(publishingYear, 10);
    if (isNaN(year) || year < 1900 || year > new Date().getFullYear() + 10) {
      setError('Please enter a valid publishing year');
      setLoading(false);
      return;
    }

    try {
      await moviesApi.updateMovie(
        id,
        { title, publishingYear: year },
        poster || undefined
      );
      navigate('/movies');
    } catch (err: any) {
      if (err.response?.status === 404) {
        setError('Movie not found');
      } else {
        setError(err.response?.data?.message || 'Failed to update movie. Please try again.');
      }
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-8 relative overflow-hidden">
      <div className="wave-pattern" />
      <div className="relative z-10 max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-8 md:mb-12">Edit</h1>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {/* Image Upload Section */}
            <div>
              <div
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                className="border-2 border-dashed border-white rounded-lg p-8 md:p-16 bg-primary-teal flex flex-col items-center justify-center min-h-[400px] cursor-pointer relative group"
              >
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                {posterPreview ? (
                  <div className="w-full h-full relative">
                    <img
                      src={posterPreview}
                      alt="Preview"
                      className="w-full h-full object-contain rounded-lg"
                    />
                  </div>
                ) : (
                  <>
                    <svg
                      className="w-16 h-16 text-white mb-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                      />
                    </svg>
                    <p className="text-white text-center">Drop other image here.</p>
                  </>
                )}
              </div>
            </div>

            {/* Form Fields Section */}
            <div className="flex flex-col gap-6">
              <div>
                <input
                  type="text"
                  placeholder="Title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  className="w-full bg-primary-teal text-white placeholder-gray-400 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent-green"
                />
              </div>
              <div>
                <input
                  type="number"
                  placeholder="Publishing year"
                  value={publishingYear}
                  onChange={(e) => setPublishingYear(e.target.value)}
                  required
                  min="1900"
                  max={new Date().getFullYear() + 10}
                  className="w-full bg-primary-teal text-white placeholder-gray-400 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent-green"
                />
              </div>
              {error && <p className="text-red-400 text-sm">{error}</p>}
              <div className="flex gap-4 mt-auto pt-4">
                <button
                  type="button"
                  onClick={() => navigate('/movies')}
                  className="flex-1 bg-primary-teal border border-white text-white font-semibold py-3 rounded-lg hover:bg-primary-light transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-accent-green text-white font-semibold py-3 rounded-lg hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Updating...' : 'Update'}
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

