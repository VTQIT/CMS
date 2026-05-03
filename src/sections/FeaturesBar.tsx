import { motion } from 'framer-motion';
import { Globe, ShieldCheck, Mail } from 'lucide-react';
import { useCMS } from '@/context/CMSContext';

const iconMap: Record<string, React.ElementType> = {
  globe: Globe,
  'shield-check': ShieldCheck,
  mail: Mail,
};

export default function FeaturesBar() {
  const { data } = useCMS();
  const { features } = data;
  const animations = data.animations.scrollReveal;

  return (
    <section
      className="w-full"
      style={{
        background: '#0e0e0e',
        borderTop: '1px solid #1a1a1a',
        borderBottom: '1px solid #1a1a1a',
      }}
    >
      <div className="max-w-[1200px] mx-auto px-6 py-5">
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-0">
          {features.map((feature, index) => {
            const IconComponent = iconMap[feature.icon] || Globe;
            return (
              <motion.div
                key={index}
                className="flex items-center gap-3 px-6 md:px-8"
                initial={animations ? { opacity: 0, y: 15 } : false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
              >
                <IconComponent
                  className="w-5 h-5 flex-shrink-0"
                  style={{ color: data.appearance.primaryColor }}
                  strokeWidth={1.5}
                />
                <div className="flex items-center gap-2">
                  <span className="text-white text-xs font-semibold tracking-wide uppercase">
                    {feature.label}
                  </span>
                  <span className="text-sm" style={{ color: '#a0a0a0' }}>
                    {feature.description}
                  </span>
                </div>
                {index < features.length - 1 && (
                  <div
                    className="hidden md:block w-px h-10 ml-8"
                    style={{ background: '#222' }}
                  />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
