import { motion } from 'framer-motion';
import { Hexagon } from 'lucide-react';
import { useCMS } from '@/context/CMSContext';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const wordVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Hero() {
  const { data } = useCMS();
  const { brand, hero } = data;
  const animations = data.animations.entranceAnimations;

  return (
    <section className="relative w-full overflow-hidden" style={{ background: '#0a0a0a' }}>
      {/* Green glow orb behind devices */}
      <motion.div
        className="absolute top-1/2 right-[10%] -translate-y-1/2 pointer-events-none"
        initial={animations ? { scale: 0.5, opacity: 0 } : false}
        animate={{ scale: 1, opacity: 0.6 }}
        transition={{ duration: 1, ease: 'easeOut' }}
      >
        <div
          className="rounded-full"
          style={{
            width: '400px',
            height: '400px',
            background: 'radial-gradient(circle, rgba(45,212,74,0.25) 0%, transparent 70%)',
          }}
        />
      </motion.div>

      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-20">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-8 items-center">
          {/* Left Column - Text */}
          <motion.div
            className="flex-1 lg:max-w-[55%]"
            variants={containerVariants}
            initial={animations ? 'hidden' : 'visible'}
            animate="visible"
          >
            {/* Brand Header */}
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-8">
              <div className="relative">
                <Hexagon className="w-10 h-10 text-[#2dd44a]" strokeWidth={2} />
                <span className="absolute inset-0 flex items-center justify-center text-white font-bold text-sm">
                  {brand.logoText}
                </span>
              </div>
              <div>
                <span className="text-white font-bold text-lg">{brand.name}</span>
                <span
                  className="block text-xs tracking-[0.15em] uppercase"
                  style={{ color: '#666' }}
                >
                  {brand.subtitle}
                </span>
              </div>
            </motion.div>

            {/* Headline */}
            <div className="mb-6">
              <motion.h1
                variants={wordVariants}
                className="text-[48px] md:text-[64px] font-extrabold leading-[1.05] tracking-[-0.02em] uppercase text-white"
              >
                {hero.headline.line1}
              </motion.h1>
              <motion.h1
                variants={wordVariants}
                className="text-[48px] md:text-[64px] font-extrabold leading-[1.05] tracking-[-0.02em] uppercase"
                style={{ color: data.appearance.primaryColor }}
              >
                {hero.headline.line2}
              </motion.h1>
              <motion.h1
                variants={wordVariants}
                className="text-[48px] md:text-[64px] font-extrabold leading-[1.05] tracking-[-0.02em] uppercase text-white"
              >
                {hero.headline.line3}
              </motion.h1>
            </div>

            {/* Description */}
            <motion.p
              variants={fadeUp}
              className="text-base leading-relaxed max-w-[440px]"
              style={{ color: '#a0a0a0' }}
            >
              {hero.description}
            </motion.p>
          </motion.div>

          {/* Right Column - Device Mockups */}
          <div className="flex-1 relative min-h-[400px] md:min-h-[500px] w-full lg:max-w-[45%]">
            {/* Laptop */}
            <motion.div
              className="relative z-10"
              initial={animations ? { x: 60, rotate: 10, opacity: 0 } : false}
              animate={{ x: 0, rotate: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.9, ease: 'easeOut' }}
            >
              <img
                src="/laptop-mockup.jpg"
                alt="X Digital Website on Laptop"
                className="w-full max-w-[500px] mx-auto rounded-lg"
                style={{
                  boxShadow: '0 25px 60px rgba(0,0,0,0.6)',
                  border: '2px solid #333',
                }}
                loading="lazy"
              />
            </motion.div>

            {/* Phone */}
            <motion.div
              className="absolute -bottom-4 left-[5%] md:left-[10%] z-20 w-[35%] max-w-[160px]"
              initial={animations ? { y: 40, rotate: -5, opacity: 0 } : false}
              animate={{ y: 0, rotate: -8, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8, ease: 'easeOut' }}
            >
              <img
                src="/phone-mockup.jpg"
                alt="X Digital on Mobile"
                className="w-full rounded-2xl"
                style={{
                  boxShadow: '0 20px 50px rgba(0,0,0,0.7)',
                  border: '2px solid #333',
                }}
                loading="lazy"
              />
            </motion.div>

            {/* Code snippet */}
            <motion.div
              className="absolute top-[-5%] left-[-5%] z-30 w-[45%] max-w-[200px]"
              initial={animations ? { y: -30, opacity: 0 } : false}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              <img
                src="/code-snippet.jpg"
                alt="Code Preview"
                className="w-full rounded-lg"
                style={{
                  boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                }}
                loading="lazy"
              />
            </motion.div>

            {/* Arrow cursor */}
            <motion.div
              className="absolute bottom-[10%] right-[5%] z-30"
              initial={animations ? { x: -20, opacity: 0 } : false}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.5 }}
            >
              <motion.svg
                width="48"
                height="64"
                viewBox="0 0 48 64"
                fill="none"
                animate={
                  animations
                    ? { y: [0, -8, 0] }
                    : {}
                }
                transition={
                  animations
                    ? { duration: 2.5, repeat: Infinity, ease: 'easeInOut' }
                    : {}
                }
              >
                <path
                  d="M8 8L8 52L18 42L26 56L32 53L24 39L36 36L8 8Z"
                  fill="#2dd44a"
                  stroke="#2dd44a"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path
                  d="M8 8L8 52L18 42L26 56L32 53L24 39L36 36L8 8Z"
                  fill="none"
                  stroke="rgba(45,212,74,0.4)"
                  strokeWidth="4"
                  strokeLinejoin="round"
                  style={{ filter: 'blur(4px)' }}
                />
              </motion.svg>
            </motion.div>

            {/* Globe wireframe icon */}
            <motion.div
              className="absolute top-[30%] left-[-10%] z-5 hidden lg:block"
              initial={animations ? { opacity: 0 } : false}
              animate={{ opacity: 0.3 }}
              transition={{ delay: 1, duration: 0.5 }}
            >
              <motion.svg
                width="60"
                height="60"
                viewBox="0 0 60 60"
                fill="none"
                animate={animations ? { rotate: 360 } : {}}
                transition={
                  animations
                    ? { duration: 30, repeat: Infinity, ease: 'linear' }
                    : {}
                }
              >
                <circle cx="30" cy="30" r="28" stroke="#555" strokeWidth="1" />
                <ellipse cx="30" cy="30" rx="14" ry="28" stroke="#555" strokeWidth="1" />
                <line x1="2" y1="30" x2="58" y2="30" stroke="#555" strokeWidth="1" />
                <ellipse cx="30" cy="30" rx="28" ry="10" stroke="#555" strokeWidth="1" />
              </motion.svg>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
