import { motion } from 'framer-motion';
import { Phone, Mail, Globe, MapPin } from 'lucide-react';
import { useCMS } from '@/context/CMSContext';

const iconMap: Record<string, React.ElementType> = {
  phone: Phone,
  mail: Mail,
  globe: Globe,
  'map-pin': MapPin,
};

export default function Footer() {
  const { data } = useCMS();
  const { footer } = data;
  const animations = data.animations.scrollReveal;

  return (
    <footer
      className="w-full"
      style={{
        background: '#080808',
        borderTop: '1px solid #1a1a1a',
      }}
    >
      <motion.div
        className="max-w-[1200px] mx-auto px-6 py-4"
        initial={animations ? { opacity: 0 } : false}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
      >
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
          {footer.contacts.map((contact, index) => {
            const IconComponent = iconMap[contact.icon] || Globe;
            return (
              <a
                key={index}
                href={contact.href}
                className="flex items-center gap-2 group transition-colors duration-200"
                target={contact.href.startsWith('http') ? '_blank' : undefined}
                rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              >
                <IconComponent
                  className="w-4 h-4 transition-colors duration-200"
                  style={{ color: '#666' }}
                  strokeWidth={1.5}
                />
                <span
                  className="text-sm transition-colors duration-200 group-hover:text-white"
                  style={{ color: '#a0a0a0' }}
                >
                  {contact.value}
                </span>
              </a>
            );
          })}
        </div>
      </motion.div>
    </footer>
  );
}
