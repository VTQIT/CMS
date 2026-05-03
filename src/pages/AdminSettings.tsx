import { useState } from 'react';
import { Hexagon, Eye, EyeOff, Lock } from 'lucide-react';
import { useCMS } from '@/context/CMSContext';
import { useAuth } from '@/context/CMSContext';

export default function AdminSettings() {
  const { data, updateField } = useCMS();
  const { changePassword } = useAuth();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [passwordError, setPasswordError] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState('');

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError('');
    setPasswordSuccess('');

    if (newPassword.length < 6) {
      setPasswordError('New password must be at least 6 characters');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError('Passwords do not match');
      return;
    }

    const success = changePassword(newPassword);
    if (success) {
      setPasswordSuccess('Password changed successfully');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } else {
      setPasswordError('Failed to change password');
    }
  };

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-white mb-2">Settings</h1>
      <p className="text-sm mb-6" style={{ color: '#a0a0a0' }}>
        Customize appearance and manage security settings.
      </p>

      {/* Appearance */}
      <div
        className="rounded-xl p-6 mb-6"
        style={{
          background: '#141414',
          border: '1px solid #222',
        }}
      >
        <h2 className="text-lg font-semibold text-white mb-4">Appearance</h2>

        {/* Primary Color */}
        <div className="mb-4">
          <label className="block text-sm font-medium mb-2" style={{ color: '#a0a0a0' }}>
            Primary Color (Accent)
          </label>
          <div className="flex items-center gap-4">
            <input
              type="color"
              value={data.appearance.primaryColor}
              onChange={(e) => updateField('appearance.primaryColor', e.target.value)}
              className="w-12 h-12 rounded-lg cursor-pointer border-0 p-0"
              style={{ background: 'transparent' }}
            />
            <input
              type="text"
              value={data.appearance.primaryColor}
              onChange={(e) => updateField('appearance.primaryColor', e.target.value)}
              className="flex-1 px-4 py-3 rounded-lg text-white text-sm outline-none transition-colors duration-200 focus:border-[#2dd44a]"
              style={{ background: '#0a0a0a', border: '1px solid #222' }}
            />
          </div>
        </div>

        {/* Live Preview */}
        <div className="mt-4">
          <label className="block text-xs font-medium mb-2" style={{ color: '#a0a0a0' }}>
            Preview
          </label>
          <div className="flex items-center gap-4 p-4 rounded-lg" style={{ background: '#0a0a0a' }}>
            <div className="relative">
              <Hexagon
                className="w-10 h-10"
                style={{ color: data.appearance.primaryColor }}
                strokeWidth={2}
              />
              <span className="absolute inset-0 flex items-center justify-center text-white font-bold text-sm">
                X
              </span>
            </div>
            <div
              className="px-4 py-2 rounded-full text-sm font-semibold"
              style={{
                background: `linear-gradient(135deg, ${data.appearance.primaryColor}, ${data.appearance.primaryColor}bb)`,
                color: '#fff',
              }}
            >
              Sample Button
            </div>
            <div
              className="text-lg font-bold"
              style={{ color: data.appearance.primaryColor }}
            >
              ₱8,000
            </div>
          </div>
        </div>
      </div>

      {/* Security */}
      <div
        className="rounded-xl p-6"
        style={{
          background: '#141414',
          border: '1px solid #222',
        }}
      >
        <h2 className="text-lg font-semibold text-white mb-4">Security</h2>

        <form onSubmit={handleChangePassword} className="space-y-4">
          {/* Current Password */}
          <div>
            <label className="block text-xs font-medium mb-2" style={{ color: '#a0a0a0' }}>
              Current Password
            </label>
            <div className="relative">
              <Lock
                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4"
                style={{ color: '#666' }}
              />
              <input
                type={showCurrent ? 'text' : 'password'}
                value={currentPassword}
                onChange={(e) => {
                  setCurrentPassword(e.target.value);
                  setPasswordError('');
                }}
                className="w-full pl-10 pr-10 py-3 rounded-lg text-white text-sm outline-none transition-colors duration-200 focus:border-[#2dd44a]"
                style={{ background: '#0a0a0a', border: '1px solid #222' }}
              />
              <button
                type="button"
                onClick={() => setShowCurrent(!showCurrent)}
                className="absolute right-3 top-1/2 -translate-y-1/2"
                style={{ color: '#666' }}
              >
                {showCurrent ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* New Password */}
          <div>
            <label className="block text-xs font-medium mb-2" style={{ color: '#a0a0a0' }}>
              New Password
            </label>
            <div className="relative">
              <Lock
                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4"
                style={{ color: '#666' }}
              />
              <input
                type={showNew ? 'text' : 'password'}
                value={newPassword}
                onChange={(e) => {
                  setNewPassword(e.target.value);
                  setPasswordError('');
                }}
                className="w-full pl-10 pr-10 py-3 rounded-lg text-white text-sm outline-none transition-colors duration-200 focus:border-[#2dd44a]"
                style={{ background: '#0a0a0a', border: '1px solid #222' }}
              />
              <button
                type="button"
                onClick={() => setShowNew(!showNew)}
                className="absolute right-3 top-1/2 -translate-y-1/2"
                style={{ color: '#666' }}
              >
                {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-xs font-medium mb-2" style={{ color: '#a0a0a0' }}>
              Confirm New Password
            </label>
            <div className="relative">
              <Lock
                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4"
                style={{ color: '#666' }}
              />
              <input
                type={showConfirm ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  setPasswordError('');
                }}
                className="w-full pl-10 pr-10 py-3 rounded-lg text-white text-sm outline-none transition-colors duration-200 focus:border-[#2dd44a]"
                style={{ background: '#0a0a0a', border: '1px solid #222' }}
              />
              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-3 top-1/2 -translate-y-1/2"
                style={{ color: '#666' }}
              >
                {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {passwordError && (
            <p className="text-sm" style={{ color: '#ef4444' }}>
              {passwordError}
            </p>
          )}
          {passwordSuccess && (
            <p className="text-sm" style={{ color: data.appearance.primaryColor }}>
              {passwordSuccess}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-3 rounded-lg text-white font-semibold text-sm transition-all duration-200"
            style={{
              background: 'linear-gradient(135deg, #2dd44a, #22a838)',
            }}
          >
            Change Password
          </button>
        </form>
      </div>
    </div>
  );
}
