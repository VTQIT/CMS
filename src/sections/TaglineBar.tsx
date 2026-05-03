import { motion } from 'framer-motion';
import { useCMS } from '@/context/CMSContext';

export default function TaglineBar() {
  const { data } = useCMS();
  const { tagline } = data;
  const animations = data.animations.entranceAnimations;

  return (
    <motion.div
      className="w-full text-center py-4 px-6"
      style={{
        background: '#0d0d0d',
        borderBottom: '1px solid #1a1a1a',
      }}
      initial={animations ? { opacity: 0, y: -20 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <p className="text-lg font-medium text-white">{tagline.line1}</p>
      <p
        className="text-lg font-bold"
        style={{ color: data.appearance.primaryColor }}
      >
        {tagline.line2}
      </p>
    </motion.div>
  );
}
