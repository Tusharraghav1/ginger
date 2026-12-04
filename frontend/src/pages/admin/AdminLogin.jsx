import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Lock, Mail, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Logo from '../../components/common/Logo';
import Button from '../../components/common/Button';

const AdminLogin = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('admin@gingercafe.com');
  const [password, setPassword] = useState('admin123');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await login(email, password);
      if (res.success) {
        navigate('/admin/dashboard');
      } else {
        setError(res.message || 'Invalid credentials');
      }
    } catch (err) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080808] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(217,169,46,0.1)_0%,transparent_70%)] pointer-events-none" />

      <div className="relative w-full max-w-md bg-[#15110C] rounded-3xl border border-[#55401C] p-8 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.9),0_0_30px_rgba(217,169,46,0.15)]">
        {/* Brand Logo Header */}
        <div className="flex flex-col items-center text-center mb-8">
          <Logo size="md" showTagline={false} />
          <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D9A92E]/10 border border-[#D9A92E]/30 text-xs text-[#F5D36D] font-medium">
            <Shield className="w-3.5 h-3.5" />
            <span>Management Console</span>
          </div>
          <h2 className="font-serif text-2xl font-bold text-white mt-3">
            Admin Sign In
          </h2>
          <p className="text-xs text-[#C7C0B4] font-light mt-1">
            Access restaurant menu, bookings, and operations
          </p>
        </div>

        {/* Demo Credentials Box */}
        <div className="mb-6 p-3.5 bg-[#1C160F] border border-[#D9A92E]/30 rounded-xl text-xs space-y-1">
          <span className="text-[#F5D36D] font-semibold block">Demo Admin Credentials:</span>
          <div className="flex justify-between text-[#C7C0B4]">
            <span>Email:</span> <strong className="text-white font-mono">admin@gingercafe.com</strong>
          </div>
          <div className="flex justify-between text-[#C7C0B4]">
            <span>Password:</span> <strong className="text-white font-mono">admin123</strong>
          </div>
        </div>

        {error && (
          <div className="mb-5 p-3.5 bg-rose-500/10 border border-rose-500/30 rounded-xl text-rose-400 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#C7C0B4] mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#8F877C] absolute left-3.5 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@gingercafe.com"
                className="w-full bg-[#1C160F] border border-[#55401C] rounded-xl py-2.5 pl-10 pr-3.5 text-sm text-white placeholder-[#8F877C] focus:border-[#D9A92E] focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#C7C0B4] mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#8F877C] absolute left-3.5 top-3" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-[#1C160F] border border-[#55401C] rounded-xl py-2.5 pl-10 pr-3.5 text-sm text-white placeholder-[#8F877C] focus:border-[#D9A92E] focus:outline-none transition-colors"
              />
            </div>
          </div>

          <Button
            type="submit"
            variant="primary"
            className="w-full py-3 mt-2"
            loading={loading}
            icon={ArrowRight}
          >
            Sign In to Dashboard
          </Button>
        </form>

        <div className="mt-6 text-center">
          <a
            href="/"
            className="text-xs text-[#8F877C] hover:text-[#D9A92E] transition-colors"
          >
            ← Return to Public Website
          </a>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
