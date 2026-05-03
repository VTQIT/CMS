import { useCMS } from '@/context/CMSContext';

interface TextFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  maxLength?: number;
  multiline?: boolean;
}

function TextField({ label, value, onChange, maxLength = 100, multiline = false }: TextFieldProps) {
  const InputComponent = multiline ? 'textarea' : 'input';
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium mb-2" style={{ color: '#a0a0a0' }}>
        {label}
      </label>
      <InputComponent
        value={value}
        onChange={(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
          if (!maxLength || e.target.value.length <= maxLength) {
            onChange(e.target.value);
          }
        }}
        className={`w-full px-4 py-3 rounded-lg text-white text-sm outline-none transition-colors duration-200 focus:border-[#2dd44a] ${
          multiline ? 'min-h-[100px] resize-vertical' : ''
        }`}
        style={{
          background: '#141414',
          border: '1px solid #222',
        }}
      />
      <div className="text-right text-xs mt-1" style={{ color: '#666' }}>
        {value.length}/{maxLength}
      </div>
    </div>
  );
}

export default function AdminContent() {
  const { data, updateField } = useCMS();

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-white mb-2">Content</h1>
      <p className="text-sm mb-6" style={{ color: '#a0a0a0' }}>
        Edit the tagline, headlines, and descriptions on your landing page.
      </p>

      {/* Tagline Section */}
      <div
        className="rounded-xl p-6 mb-6"
        style={{
          background: '#141414',
          border: '1px solid #222',
        }}
      >
        <h2 className="text-lg font-semibold text-white mb-4">Top Tagline</h2>
        <TextField
          label="Tagline Line 1"
          value={data.tagline.line1}
          onChange={(v) => updateField('tagline.line1', v)}
          maxLength={100}
        />
        <TextField
          label="Tagline Line 2"
          value={data.tagline.line2}
          onChange={(v) => updateField('tagline.line2', v)}
          maxLength={100}
        />
      </div>

      {/* Hero Section */}
      <div
        className="rounded-xl p-6 mb-6"
        style={{
          background: '#141414',
          border: '1px solid #222',
        }}
      >
        <h2 className="text-lg font-semibold text-white mb-4">Hero Headline</h2>
        <TextField
          label="Headline Word 1"
          value={data.hero.headline.line1}
          onChange={(v) => updateField('hero.headline.line1', v)}
          maxLength={50}
        />
        <TextField
          label="Headline Word 2 (Green Accent)"
          value={data.hero.headline.line2}
          onChange={(v) => updateField('hero.headline.line2', v)}
          maxLength={50}
        />
        <TextField
          label="Headline Word 3"
          value={data.hero.headline.line3}
          onChange={(v) => updateField('hero.headline.line3', v)}
          maxLength={50}
        />
      </div>

      {/* Description Section */}
      <div
        className="rounded-xl p-6"
        style={{
          background: '#141414',
          border: '1px solid #222',
        }}
      >
        <h2 className="text-lg font-semibold text-white mb-4">Hero Description</h2>
        <TextField
          label="Description Text"
          value={data.hero.description}
          onChange={(v) => updateField('hero.description', v)}
          maxLength={300}
          multiline
        />
      </div>
    </div>
  );
}
