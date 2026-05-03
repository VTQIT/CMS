import { Routes, Route } from 'react-router';
import { CMSProvider } from '@/context/CMSContext';
import Home from '@/pages/Home';
import AdminLogin from '@/pages/AdminLogin';
import AdminLayout from '@/components/admin/AdminLayout';
import AdminDashboard from '@/pages/AdminDashboard';
import AdminContent from '@/pages/AdminContent';
import AdminPackages from '@/pages/AdminPackages';
import AdminFeatures from '@/pages/AdminFeatures';
import AdminFooter from '@/pages/AdminFooter';
import AdminAnimations from '@/pages/AdminAnimations';
import AdminSettings from '@/pages/AdminSettings';

export default function App() {
  return (
    <CMSProvider>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="content" element={<AdminContent />} />
          <Route path="packages" element={<AdminPackages />} />
          <Route path="features" element={<AdminFeatures />} />
          <Route path="footer" element={<AdminFooter />} />
          <Route path="animations" element={<AdminAnimations />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>
      </Routes>
    </CMSProvider>
  );
}
