import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Hexagon, Lock, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '@/context/CMSContext';

export default function AdminLogin() {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/admin');
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    setTimeout(() => {
      const success = login(password);
      if (success) {
        navigate('/admin');
      } else {
        setError('Invalid password. Please try again.');
        setIsLoading(false);
      }
    }, 300);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ background: '#0a0a0a' }}
    >
      <div
        className="w-full max-w-[400px] rounded-xl p-10"
        style={{
          background: '#141414',
          border: '1px solid #222',
        }}
      >
        {/* Logo */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="relative">
            <Hexagon className="w-10 h-10 text-[#2dd44a]" strokeWidth={2} />
            <span className="absolute inset-0 flex items-center justify-center text-white font-bold text-sm">
              X
            </span>
          </div>
          <div>
            <h1 className="text-white font-bold text-xl">X Digital</h1>
            <p className="text-xs uppercase tracking-widest" style={{ color: '#666' }}>
              CMS Admin
            </p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              className="block text-sm font-medium mb-2"
              style={{ color: '#a0a0a0' }}
            >
              Password
            </label>
            <div className="relative">
              <Lock
                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4"
                style={{ color: '#666' }}
              />
              <input
                ref={inputRef}
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError('');
                }}
                className="w-full pl-10 pr-10 py-3 rounded-lg text-white text-sm outline-none transition-colors duration-200 focus:border-[#2dd44a]"
                style={{
                  background: '#0a0a0a',
                  border: `1px solid ${error ? '#ef4444' : '#222'}`,
                }}
                placeholder="Enter admin password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2"
                style={{ color: '#666' }}
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
            {error && (
              <p className="mt-2 text-sm" style={{ color: '#ef4444' }}>
                {error}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isLoading || !password}
            className="w-full py-3 rounded-lg text-white font-semibold text-sm transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              background: isLoading
                ? '#1a1a1a'
                : 'linear-gradient(135deg, #2dd44a, #22a838)',
            }}
          >
            {isLoading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className="mt-6 text-center text-xs" style={{ color: '#666' }}>
          Default password: admin123
        </p>
      </div>
    </div>
  );
}
