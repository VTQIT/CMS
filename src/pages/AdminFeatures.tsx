import { Globe, ShieldCheck, Mail, Server, Lock, Bell } from 'lucide-react';
import { useCMS } from '@/context/CMSContext';

const availableIcons = [
  { name: 'globe', component: Globe },
  { name: 'shield-check', component: ShieldCheck },
  { name: 'mail', component: Mail },
  { name: 'server', component: Server },
  { name: 'lock', component: Lock },
  { name: 'bell', component: Bell },
];

export default function AdminFeatures() {
  const { data, updateSection } = useCMS();
  const { features } = data;

  const updateFeature = (index: number, field: string, value: string) => {
    const newFeatures = features.map((f, i) =>
      i === index ? { ...f, [field]: value } : f
    );
    updateSection('features', newFeatures);
  };

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-white mb-2">Features</h1>
      <p className="text-sm mb-6" style={{ color: '#a0a0a0' }}>
        Edit the three feature items displayed in the features bar.
      </p>

      <div className="space-y-4">
        {features.map((feature, index) => (
          <div
            key={index}
            className="rounded-xl p-6"
            style={{
              background: '#141414',
              border: '1px solid #222',
            }}
          >
            <div className="flex items-center gap-2 mb-4">
              <span
                className="text-xs font-semibold uppercase px-2 py-1 rounded"
                style={{ background: '#1a1a1a', color: '#a0a0a0' }}
              >
                Feature {index + 1}
              </span>
            </div>

            {/* Icon */}
            <div className="mb-4">
              <label className="block text-xs font-medium mb-2" style={{ color: '#a0a0a0' }}>
                Icon
              </label>
              <select
                value={feature.icon}
                onChange={(e) => updateFeature(index, 'icon', e.target.value)}
                className="w-full px-4 py-3 rounded-lg text-white text-sm outline-none transition-colors duration-200 focus:border-[#2dd44a]"
                style={{ background: '#0a0a0a', border: '1px solid #222' }}
              >
                {availableIcons.map((icon) => (
                  <option key={icon.name} value={icon.name} style={{ background: '#0a0a0a' }}>
                    {icon.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Label */}
            <div className="mb-4">
              <label className="block text-xs font-medium mb-2" style={{ color: '#a0a0a0' }}>
                Label
              </label>
              <input
                value={feature.label}
                onChange={(e) => updateFeature(index, 'label', e.target.value)}
                className="w-full px-4 py-3 rounded-lg text-white text-sm outline-none transition-colors duration-200 focus:border-[#2dd44a]"
                style={{ background: '#0a0a0a', border: '1px solid #222' }}
                placeholder="e.g., .COM"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-medium mb-2" style={{ color: '#a0a0a0' }}>
                Description
              </label>
              <input
                value={feature.description}
                onChange={(e) => updateFeature(index, 'description', e.target.value)}
                className="w-full px-4 py-3 rounded-lg text-white text-sm outline-none transition-colors duration-200 focus:border-[#2dd44a]"
                style={{ background: '#0a0a0a', border: '1px solid #222' }}
                placeholder="e.g., Domain & Hosting"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
