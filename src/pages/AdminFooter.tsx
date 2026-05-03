import { Phone, Mail, Globe, MapPin, Link, Plus, Trash2 } from 'lucide-react';
import { useCMS } from '@/context/CMSContext';

const availableIcons = [
  { name: 'phone', component: Phone },
  { name: 'mail', component: Mail },
  { name: 'globe', component: Globe },
  { name: 'map-pin', component: MapPin },
  { name: 'link', component: Link },
];

export default function AdminFooter() {
  const { data, updateSection } = useCMS();
  const { footer } = data;

  const updateContact = (index: number, field: string, value: string) => {
    const newContacts = footer.contacts.map((c, i) =>
      i === index ? { ...c, [field]: value } : c
    );
    updateSection('footer', { contacts: newContacts });
  };

  const addContact = () => {
    const newContacts = [
      ...footer.contacts,
      { icon: 'link', value: 'New Contact', href: '#' },
    ];
    updateSection('footer', { contacts: newContacts });
  };

  const removeContact = (index: number) => {
    const newContacts = footer.contacts.filter((_, i) => i !== index);
    updateSection('footer', { contacts: newContacts });
  };

  const moveContact = (index: number, direction: 'up' | 'down') => {
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= footer.contacts.length) return;
    const newContacts = [...footer.contacts];
    [newContacts[index], newContacts[newIndex]] = [newContacts[newIndex], newContacts[index]];
    updateSection('footer', { contacts: newContacts });
  };

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-white mb-2">Footer</h1>
      <p className="text-sm mb-6" style={{ color: '#a0a0a0' }}>
        Edit contact information displayed in the footer bar.
      </p>

      <div className="space-y-4">
        {footer.contacts.map((contact, index) => (
          <div
            key={index}
            className="rounded-xl p-6"
            style={{
              background: '#141414',
              border: '1px solid #222',
            }}
          >
            <div className="flex items-center justify-between mb-4">
              <span
                className="text-xs font-semibold uppercase px-2 py-1 rounded"
                style={{ background: '#1a1a1a', color: '#a0a0a0' }}
              >
                Contact {index + 1}
              </span>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => moveContact(index, 'up')}
                  disabled={index === 0}
                  className="p-1.5 rounded-lg disabled:opacity-30 transition-colors duration-200 hover:bg-[#1a1a1a]"
                  style={{ color: '#a0a0a0' }}
                >
                  &#8593;
                </button>
                <button
                  onClick={() => moveContact(index, 'down')}
                  disabled={index === footer.contacts.length - 1}
                  className="p-1.5 rounded-lg disabled:opacity-30 transition-colors duration-200 hover:bg-[#1a1a1a]"
                  style={{ color: '#a0a0a0' }}
                >
                  &#8595;
                </button>
                <button
                  onClick={() => removeContact(index)}
                  className="p-1.5 rounded-lg transition-colors duration-200 hover:bg-[#1a1a1a]"
                  style={{ color: '#ef4444' }}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Icon */}
            <div className="mb-4">
              <label className="block text-xs font-medium mb-2" style={{ color: '#a0a0a0' }}>
                Icon
              </label>
              <select
                value={contact.icon}
                onChange={(e) => updateContact(index, 'icon', e.target.value)}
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

            {/* Value */}
            <div className="mb-4">
              <label className="block text-xs font-medium mb-2" style={{ color: '#a0a0a0' }}>
                Display Text
              </label>
              <input
                value={contact.value}
                onChange={(e) => updateContact(index, 'value', e.target.value)}
                className="w-full px-4 py-3 rounded-lg text-white text-sm outline-none transition-colors duration-200 focus:border-[#2dd44a]"
                style={{ background: '#0a0a0a', border: '1px solid #222' }}
              />
            </div>

            {/* Href */}
            <div>
              <label className="block text-xs font-medium mb-2" style={{ color: '#a0a0a0' }}>
                Link (tel:, mailto:, https://, or #)
              </label>
              <input
                value={contact.href}
                onChange={(e) => updateContact(index, 'href', e.target.value)}
                className="w-full px-4 py-3 rounded-lg text-white text-sm outline-none transition-colors duration-200 focus:border-[#2dd44a]"
                style={{ background: '#0a0a0a', border: '1px solid #222' }}
              />
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={addContact}
        className="mt-4 flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200"
        style={{
          background: `${data.appearance.primaryColor}15`,
          color: data.appearance.primaryColor,
          border: `1px solid ${data.appearance.primaryColor}30`,
        }}
      >
        <Plus className="w-4 h-4" />
        Add Contact Item
      </button>
    </div>
  );
}
