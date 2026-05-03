import { motion } from 'framer-motion';
import { Rocket, Building, Check } from 'lucide-react';
import { useCMS } from '@/context/CMSContext';

const iconMap: Record<string, React.ElementType> = {
  rocket: Rocket,
  building: Building,
};

export default function Packages() {
  const { data } = useCMS();
  const { packages } = data;
  const animations = data.animations.scrollReveal;

  return (
    <section className="w-full py-20" style={{ background: '#0a0a0a' }}>
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Label */}
        <motion.p
          className="text-center text-xs tracking-[0.2em] uppercase mb-8"
          style={{ color: '#666' }}
          initial={animations ? { opacity: 0 } : false}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <span className="mx-2">&#9679;</span>
          {packages.sectionLabel}
          <span className="mx-2">&#9679;</span>
        </motion.p>

        {/* Cards */}
        <div className="flex flex-col md:flex-row gap-6">
          {packages.cards.map((card, cardIndex) => {
            const IconComponent = iconMap[card.icon] || Rocket;
            const isFeatured = card.isFeatured;

            return (
              <motion.div
                key={card.id}
                className="flex-1 relative rounded-xl p-8"
                style={{
                  background: isFeatured ? '#141414' : '#141414',
                  border: isFeatured
                    ? `2px solid ${data.appearance.primaryColor}`
                    : '1px solid #222',
                  boxShadow: isFeatured
                    ? `0 0 40px ${data.appearance.primaryColor}14`
                    : 'none',
                }}
                initial={
                  animations
                    ? { opacity: 0, x: cardIndex === 0 ? -30 : 30 }
                    : false
                }
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: cardIndex === 0 ? 0.1 : 0.2, duration: 0.6 }}
              >
                {/* Promo Badge */}
                {isFeatured && card.promoBadge && (
                  <div
                    className="absolute -top-3 right-6 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wide uppercase"
                    style={{
                      background: data.appearance.primaryColor,
                      color: '#000',
                    }}
                  >
                    {card.promoBadge}
                  </div>
                )}

                {/* Header */}
                <div className="flex items-center gap-3 mb-5">
                  <IconComponent
                    className="w-6 h-6"
                    style={{ color: data.appearance.primaryColor }}
                    strokeWidth={1.5}
                  />
                  <div>
                    <span className="text-white text-xs font-semibold tracking-wide uppercase">
                      {card.name}
                    </span>
                    <span className="text-xs tracking-wide uppercase ml-2" style={{ color: '#666' }}>
                      | {card.pageCount}
                    </span>
                  </div>
                </div>

                {/* Price */}
                <div
                  className="text-[42px] font-bold mb-6"
                  style={{ color: isFeatured ? data.appearance.primaryColor : '#fff' }}
                >
                  {card.price}
                </div>

                {/* Features */}
                <ul className="space-y-3">
                  {card.features.map((feature, fIndex) => (
                    <motion.li
                      key={fIndex}
                      className="flex items-start gap-3 text-sm"
                      style={{ color: '#a0a0a0' }}
                      initial={animations ? { opacity: 0 } : false}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + fIndex * 0.08, duration: 0.4 }}
                    >
                      <Check
                        className="w-4 h-4 flex-shrink-0 mt-0.5"
                        style={{ color: data.appearance.primaryColor }}
                        strokeWidth={2.5}
                      />
                      <span>{feature}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
