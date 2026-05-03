import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { useCMS } from '@/context/CMSContext';

export default function BottomCTA() {
  const { data } = useCMS();
  const { bottomCTA } = data;
  const animations = data.animations.scrollReveal;

  return (
    <section
      id="contact"
      className="w-full"
      style={{
        background: '#0d0d0d',
        borderTop: '1px solid #1a1a1a',
      }}
    >
      <div className="max-w-[1200px] mx-auto px-6 py-6">
        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          {/* Left - Text */}
          <motion.div
            className="flex items-center gap-3"
            initial={animations ? { opacity: 0, x: -20 } : false}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <CheckCircle
              className="w-6 h-6 flex-shrink-0"
              style={{
                color: data.appearance.primaryColor,
                fill: 'rgba(45,212,74,0.15)',
              }}
              strokeWidth={1.5}
            />
            <span className="text-white font-bold text-lg md:text-xl uppercase tracking-tight">
              {bottomCTA.text}
            </span>
          </motion.div>

          {/* Right - CTA Button */}
          <motion.a
            href={bottomCTA.buttonLink}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-white text-sm font-bold uppercase tracking-wide transition-all duration-200"
            style={{
              background: `linear-gradient(135deg, ${data.appearance.primaryColor}, ${data.appearance.primaryColor}bb)`,
            }}
            whileHover={{
              y: -2,
              boxShadow: `0 8px 24px ${data.appearance.primaryColor}4d`,
            }}
            whileTap={{ y: 0 }}
            initial={animations ? { opacity: 0, scale: 0.9 } : false}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            {bottomCTA.buttonText}
            <ArrowRight className="w-[18px] h-[18px]" strokeWidth={2.5} />
          </motion.a>
        </div>
      </div>
    </section>
  );
}
