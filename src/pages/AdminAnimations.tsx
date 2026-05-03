import { useCMS } from '@/context/CMSContext';

interface ToggleRowProps {
  label: string;
  description: string;
  enabled: boolean;
  onChange: () => void;
  primaryColor: string;
}

function ToggleRow({ label, description, enabled, onChange, primaryColor }: ToggleRowProps) {
  return (
    <div
      className="flex items-center justify-between p-5 rounded-xl"
      style={{
        background: '#141414',
        border: '1px solid #222',
      }}
    >
      <div>
        <div className="text-white font-medium text-sm">{label}</div>
        <div className="text-xs mt-1" style={{ color: '#a0a0a0' }}>
          {description}
        </div>
      </div>
      <button
        onClick={onChange}
        className="relative w-11 h-6 rounded-full transition-colors duration-200 flex-shrink-0"
        style={{
          background: enabled ? primaryColor : '#333',
        }}
      >
        <div
          className="absolute top-0.5 w-5 h-5 rounded-full bg-white transition-transform duration-200"
          style={{
            transform: enabled ? 'translateX(22px)' : 'translateX(2px)',
          }}
        />
      </button>
    </div>
  );
}

export default function AdminAnimations() {
  const { data, updateField } = useCMS();
  const { animations, appearance } = data;

  const toggles = [
    {
      label: 'Entrance Animations',
      description: 'Animate elements when they first appear on the page',
      field: 'animations.entranceAnimations',
      value: animations.entranceAnimations,
    },
    {
      label: 'Cursor Glow Effect',
      description: 'Show a subtle green glow following the mouse cursor',
      field: 'animations.cursorGlow',
      value: animations.cursorGlow,
    },
    {
      label: 'Scroll Reveal',
      description: 'Animate sections as they scroll into view',
      field: 'animations.scrollReveal',
      value: animations.scrollReveal,
    },
    {
      label: 'Particle Background Video',
      description: 'Show animated particle effects in the background',
      field: 'animations.particleVideo',
      value: animations.particleVideo,
    },
  ];

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-white mb-2">Animations</h1>
      <p className="text-sm mb-6" style={{ color: '#a0a0a0' }}>
        Toggle animation effects on your landing page. Disable for better performance or accessibility.
      </p>

      <div className="space-y-3">
        {toggles.map((toggle) => (
          <ToggleRow
            key={toggle.field}
            label={toggle.label}
            description={toggle.description}
            enabled={toggle.value}
            onChange={() => updateField(toggle.field, !toggle.value)}
            primaryColor={appearance.primaryColor}
          />
        ))}
      </div>

      {/* Info box */}
      <div
        className="mt-6 p-4 rounded-lg"
        style={{
          background: '#1a1200',
          border: '1px solid #332200',
        }}
      >
        <p className="text-xs" style={{ color: '#a0a0a0' }}>
          <span className="font-semibold" style={{ color: '#f59e0b' }}>Tip:</span>{' '}
          Animations respect the user's "prefers-reduced-motion" system setting. If a visitor has
          reduced motion enabled, animations will be automatically disabled regardless of these settings.
        </p>
      </div>
    </div>
  );
}
