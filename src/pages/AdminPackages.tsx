import { Rocket, Building, Star, Briefcase, Zap, Crown } from 'lucide-react';
import { useCMS } from '@/context/CMSContext';
import type { PackageCard } from '@/types/cms';

const availableIcons = [
  { name: 'rocket', component: Rocket },
  { name: 'building', component: Building },
  { name: 'star', component: Star },
  { name: 'briefcase', component: Briefcase },
  { name: 'zap', component: Zap },
  { name: 'crown', component: Crown },
];

export default function AdminPackages() {
  const { data, updateSection } = useCMS();
  const { packages } = data;

  const updateCard = (index: number, updates: Partial<PackageCard>) => {
    const newCards = packages.cards.map((card, i) =>
      i === index ? { ...card, ...updates } : card
    );
    updateSection('packages', { ...packages, cards: newCards });
  };

  const updateFeature = (cardIndex: number, featureIndex: number, value: string) => {
    const newCards = packages.cards.map((card, i) => {
      if (i !== cardIndex) return card;
      const newFeatures = card.features.map((f, fi) => (fi === featureIndex ? value : f));
      return { ...card, features: newFeatures };
    });
    updateSection('packages', { ...packages, cards: newCards });
  };

  const addFeature = (cardIndex: number) => {
    const newCards = packages.cards.map((card, i) => {
      if (i !== cardIndex) return card;
      return { ...card, features: [...card.features, 'New Feature'] };
    });
    updateSection('packages', { ...packages, cards: newCards });
  };

  const removeFeature = (cardIndex: number, featureIndex: number) => {
    const newCards = packages.cards.map((card, i) => {
      if (i !== cardIndex) return card;
      return { ...card, features: card.features.filter((_, fi) => fi !== featureIndex) };
    });
    updateSection('packages', { ...packages, cards: newCards });
  };

  const moveFeature = (cardIndex: number, featureIndex: number, direction: 'up' | 'down') => {
    const card = packages.cards[cardIndex];
    if (!card) return;
    const newIndex = direction === 'up' ? featureIndex - 1 : featureIndex + 1;
    if (newIndex < 0 || newIndex >= card.features.length) return;

    const newFeatures = [...card.features];
    [newFeatures[featureIndex], newFeatures[newIndex]] = [newFeatures[newIndex], newFeatures[featureIndex]];

    const newCards = packages.cards.map((c, i) =>
      i === cardIndex ? { ...c, features: newFeatures } : c
    );
    updateSection('packages', { ...packages, cards: newCards });
  };

  return (
    <div className="max-w-4xl">
      <h1 className="text-2xl font-bold text-white mb-2">Packages</h1>
      <p className="text-sm mb-6" style={{ color: '#a0a0a0' }}>
        Edit pricing packages, features, and promotional badges.
      </p>

      {/* Section Label */}
      <div
        className="rounded-xl p-6 mb-6"
        style={{ background: '#141414', border: '1px solid #222' }}
      >
        <label className="block text-sm font-medium mb-2" style={{ color: '#a0a0a0' }}>
          Section Label
        </label>
        <input
          value={packages.sectionLabel}
          onChange={(e) => updateSection('packages', { ...packages, sectionLabel: e.target.value })}
          className="w-full px-4 py-3 rounded-lg text-white text-sm outline-none transition-colors duration-200 focus:border-[#2dd44a]"
          style={{ background: '#0a0a0a', border: '1px solid #222' }}
        />
      </div>

      {/* Package Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {packages.cards.map((card, cardIndex) => (
          <div
            key={card.id}
            className="rounded-xl p-6"
            style={{
              background: '#141414',
              border: card.isFeatured
                ? `2px solid ${data.appearance.primaryColor}`
                : '1px solid #222',
            }}
          >
            <div className="flex items-center gap-2 mb-4">
              <span
                className="text-xs font-semibold uppercase px-2 py-1 rounded"
                style={{
                  background: card.isFeatured
                    ? `${data.appearance.primaryColor}22`
                    : '#1a1a1a',
                  color: card.isFeatured ? data.appearance.primaryColor : '#a0a0a0',
                }}
              >
                {card.isFeatured ? 'Featured' : 'Standard'}
              </span>
            </div>

            {/* Card Name */}
            <div className="mb-4">
              <label className="block text-xs font-medium mb-2" style={{ color: '#a0a0a0' }}>
                Package Name
              </label>
              <input
                value={card.name}
                onChange={(e) => updateCard(cardIndex, { name: e.target.value })}
                className="w-full px-4 py-3 rounded-lg text-white text-sm outline-none transition-colors duration-200 focus:border-[#2dd44a]"
                style={{ background: '#0a0a0a', border: '1px solid #222' }}
              />
            </div>

            {/* Page Count */}
            <div className="mb-4">
              <label className="block text-xs font-medium mb-2" style={{ color: '#a0a0a0' }}>
                Page Count
              </label>
              <input
                value={card.pageCount}
                onChange={(e) => updateCard(cardIndex, { pageCount: e.target.value })}
                className="w-full px-4 py-3 rounded-lg text-white text-sm outline-none transition-colors duration-200 focus:border-[#2dd44a]"
                style={{ background: '#0a0a0a', border: '1px solid #222' }}
              />
            </div>

            {/* Icon */}
            <div className="mb-4">
              <label className="block text-xs font-medium mb-2" style={{ color: '#a0a0a0' }}>
                Icon
              </label>
              <select
                value={card.icon}
                onChange={(e) => updateCard(cardIndex, { icon: e.target.value })}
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

            {/* Price */}
            <div className="mb-4">
              <label className="block text-xs font-medium mb-2" style={{ color: '#a0a0a0' }}>
                Price
              </label>
              <input
                value={card.price}
                onChange={(e) => updateCard(cardIndex, { price: e.target.value })}
                className="w-full px-4 py-3 rounded-lg text-white text-sm outline-none transition-colors duration-200 focus:border-[#2dd44a]"
                style={{ background: '#0a0a0a', border: '1px solid #222' }}
              />
            </div>

            {/* Featured Toggle */}
            <div className="mb-4 flex items-center justify-between">
              <label className="text-xs font-medium" style={{ color: '#a0a0a0' }}>
                Featured Package
              </label>
              <button
                onClick={() => {
                  const newCards = packages.cards.map((c, i) => ({
                    ...c,
                    isFeatured: i === cardIndex ? !c.isFeatured : false,
                  }));
                  updateSection('packages', { ...packages, cards: newCards });
                }}
                className="relative w-11 h-6 rounded-full transition-colors duration-200"
                style={{
                  background: card.isFeatured ? data.appearance.primaryColor : '#333',
                }}
              >
                <div
                  className="absolute top-0.5 w-5 h-5 rounded-full bg-white transition-transform duration-200"
                  style={{
                    transform: card.isFeatured ? 'translateX(22px)' : 'translateX(2px)',
                  }}
                />
              </button>
            </div>

            {/* Promo Badge */}
            {card.isFeatured && (
              <div className="mb-4">
                <label className="block text-xs font-medium mb-2" style={{ color: '#a0a0a0' }}>
                  Promo Badge Text
                </label>
                <input
                  value={card.promoBadge}
                  onChange={(e) => updateCard(cardIndex, { promoBadge: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg text-white text-sm outline-none transition-colors duration-200 focus:border-[#2dd44a]"
                  style={{ background: '#0a0a0a', border: '1px solid #222' }}
                />
              </div>
            )}

            {/* Features */}
            <div className="mb-4">
              <label className="block text-xs font-medium mb-2" style={{ color: '#a0a0a0' }}>
                Features
              </label>
              <div className="space-y-2">
                {card.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center gap-2">
                    <input
                      value={feature}
                      onChange={(e) =>
                        updateFeature(cardIndex, featureIndex, e.target.value)
                      }
                      className="flex-1 px-3 py-2 rounded-lg text-white text-sm outline-none transition-colors duration-200 focus:border-[#2dd44a]"
                      style={{ background: '#0a0a0a', border: '1px solid #222' }}
                    />
                    <button
                      onClick={() => moveFeature(cardIndex, featureIndex, 'up')}
                      disabled={featureIndex === 0}
                      className="p-2 rounded-lg disabled:opacity-30 transition-colors duration-200 hover:bg-[#1a1a1a]"
                      style={{ color: '#a0a0a0' }}
                    >
                      &#8593;
                    </button>
                    <button
                      onClick={() => moveFeature(cardIndex, featureIndex, 'down')}
                      disabled={featureIndex === card.features.length - 1}
                      className="p-2 rounded-lg disabled:opacity-30 transition-colors duration-200 hover:bg-[#1a1a1a]"
                      style={{ color: '#a0a0a0' }}
                    >
                      &#8595;
                    </button>
                    <button
                      onClick={() => removeFeature(cardIndex, featureIndex)}
                      className="p-2 rounded-lg transition-colors duration-200 hover:bg-[#1a1a1a]"
                      style={{ color: '#ef4444' }}
                    >
                      &#10005;
                    </button>
                  </div>
                ))}
              </div>
              <button
                onClick={() => addFeature(cardIndex)}
                className="mt-2 text-sm font-medium transition-colors duration-200 hover:opacity-80"
                style={{ color: data.appearance.primaryColor }}
              >
                + Add Feature
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
