import { FileText, Package, Sparkles, Play } from 'lucide-react';
import { useCMS } from '@/context/CMSContext';
import { Link } from 'react-router';

export default function AdminDashboard() {
  const { data, resetToDefaults, saveToStorage } = useCMS();

  const stats = [
    {
      label: 'Content Sections',
      value: 6,
      icon: FileText,
    },
    {
      label: 'Packages',
      value: data.packages.cards.length,
      icon: Package,
    },
    {
      label: 'Features',
      value: data.features.length,
      icon: Sparkles,
    },
    {
      label: 'Animations',
      value: data.animations.entranceAnimations ? 'Enabled' : 'Disabled',
      icon: Play,
    },
  ];

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all data to defaults? This cannot be undone.')) {
      resetToDefaults();
      setTimeout(() => saveToStorage(), 100);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-2">Welcome to X Digital CMS</h1>
      <p className="text-sm mb-8" style={{ color: '#a0a0a0' }}>
        Manage your landing page content, packages, and settings from this dashboard.
      </p>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl p-5"
            style={{
              background: '#141414',
              border: '1px solid #222',
            }}
          >
            <stat.icon
              className="w-5 h-5 mb-3"
              style={{ color: data.appearance.primaryColor }}
              strokeWidth={1.5}
            />
            <div
              className="text-[32px] font-bold mb-1"
              style={{ color: data.appearance.primaryColor }}
            >
              {stat.value}
            </div>
            <div className="text-xs" style={{ color: '#a0a0a0' }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        <Link
          to="/"
          target="_blank"
          className="flex items-center justify-center gap-2 py-4 rounded-xl text-white font-semibold text-sm transition-all duration-200 hover:opacity-90"
          style={{
            background: 'linear-gradient(135deg, #2dd44a, #22a838)',
          }}
        >
          Preview Site
        </Link>
        <button
          onClick={handleReset}
          className="flex items-center justify-center gap-2 py-4 rounded-xl text-sm font-semibold transition-all duration-200"
          style={{
            background: 'transparent',
            border: '1px solid #ef4444',
            color: '#ef4444',
          }}
        >
          Reset to Defaults
        </button>
      </div>

      {/* Quick Links */}
      <h2 className="text-lg font-semibold text-white mb-4">Quick Links</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {[
          { to: '/admin/content', label: 'Edit Content', desc: 'Headlines, descriptions' },
          { to: '/admin/packages', label: 'Edit Packages', desc: 'Pricing and features' },
          { to: '/admin/features', label: 'Edit Features', desc: 'Features bar items' },
          { to: '/admin/animations', label: 'Animations', desc: 'Toggle effects' },
          { to: '/admin/settings', label: 'Settings', desc: 'Colors and password' },
        ].map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className="p-4 rounded-lg transition-colors duration-200 hover:bg-[#1a1a1a]"
            style={{
              background: '#141414',
              border: '1px solid #222',
            }}
          >
            <div className="text-white font-medium text-sm">{link.label}</div>
            <div className="text-xs mt-1" style={{ color: '#a0a0a0' }}>
              {link.desc}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
