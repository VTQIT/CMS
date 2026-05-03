import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router';
import {
  LayoutDashboard,
  FileText,
  Package,
  Sparkles,
  Play,
  Settings,
  LogOut,
  Hexagon,
  Menu,
  X,
  Contact,
} from 'lucide-react';
import { useAuth } from '@/context/CMSContext';
import { useCMS } from '@/context/CMSContext';
import { useEffect } from 'react';

const navItems = [
  { to: '/admin', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { to: '/admin/content', icon: FileText, label: 'Content', end: false },
  { to: '/admin/packages', icon: Package, label: 'Packages', end: false },
  { to: '/admin/features', icon: Sparkles, label: 'Features', end: false },
  { to: '/admin/footer', icon: Contact, label: 'Footer', end: false },
  { to: '/admin/animations', icon: Play, label: 'Animations', end: false },
  { to: '/admin/settings', icon: Settings, label: 'Settings', end: false },
];

export default function AdminLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { logout, isAuthenticated } = useAuth();
  const { isDirty, saveToStorage } = useCMS();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/admin/login');
    }
  }, [isAuthenticated, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const handleSave = () => {
    saveToStorage();
  };

  return (
    <div className="min-h-screen flex" style={{ background: '#0a0a0a' }}>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden"
          style={{ background: 'rgba(0,0,0,0.7)' }}
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-[240px] flex-shrink-0 transition-transform duration-200 lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{
          background: '#0e0e0e',
          borderRight: '1px solid #1a1a1a',
        }}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between p-4 h-14" style={{ borderBottom: '1px solid #1a1a1a' }}>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Hexagon className="w-7 h-7 text-[#2dd44a]" strokeWidth={2} />
              <span className="absolute inset-0 flex items-center justify-center text-white font-bold text-[10px]">
                X
              </span>
            </div>
            <span className="text-white font-semibold text-sm">X Digital CMS</span>
          </div>
          <button
            className="lg:hidden"
            onClick={() => setMobileOpen(false)}
            style={{ color: '#a0a0a0' }}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-3 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-3 rounded-lg text-sm transition-all duration-200 ${
                  isActive
                    ? 'text-white'
                    : 'text-[#a0a0a0] hover:text-white'
                }`
              }
              style={({ isActive }) => ({
                background: isActive ? 'rgba(45,212,74,0.05)' : 'transparent',
                borderLeft: isActive ? '3px solid #2dd44a' : '3px solid transparent',
              })}
            >
              <item.icon className="w-[18px] h-[18px]" strokeWidth={1.5} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Sidebar Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-3" style={{ borderTop: '1px solid #1a1a1a' }}>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-3 rounded-lg text-sm w-full transition-colors duration-200 hover:text-white"
            style={{ color: '#a0a0a0' }}
          >
            <LogOut className="w-[18px] h-[18px]" strokeWidth={1.5} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header
          className="flex items-center justify-between h-14 px-4 lg:px-6 flex-shrink-0"
          style={{
            background: '#0d0d0d',
            borderBottom: '1px solid #1a1a1a',
          }}
        >
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden"
              onClick={() => setMobileOpen(true)}
              style={{ color: '#a0a0a0' }}
            >
              <Menu className="w-5 h-5" />
            </button>
            <h2 className="text-white font-semibold text-base">X Digital CMS</h2>
          </div>
          <div className="flex items-center gap-3">
            {isDirty && (
              <span className="text-xs hidden sm:inline" style={{ color: '#a0a0a0' }}>
                Unsaved changes
              </span>
            )}
            <button
              onClick={handleSave}
              className="px-4 py-2 rounded-lg text-white text-xs font-semibold transition-all duration-200"
              style={{
                background: isDirty
                  ? 'linear-gradient(135deg, #2dd44a, #22a838)'
                  : '#1a1a1a',
              }}
            >
              {isDirty ? 'Save Changes' : 'Saved'}
            </button>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-auto p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
