import React, { createContext, useContext, useReducer, useCallback, useEffect, useState } from 'react';
import type { CMSData } from '@/types/cms';

const DEFAULT_DATA: CMSData = {
  brand: {
    name: 'X Digital',
    subtitle: 'IT CONSULTANCY',
    logoText: 'X',
  },
  tagline: {
    line1: 'Professional Websites,',
    line2: 'No Monthly Costs',
  },
  hero: {
    headline: {
      line1: 'WE BUILD',
      line2: 'CUSTOMIZED',
      line3: 'WEBSITE',
    },
    description:
      'Our web app development services are tailored specifically for small businesses and startups, giving you the tools you need to grow and thrive.',
  },
  features: [
    { icon: 'globe', label: '.COM', description: 'Domain & Hosting' },
    { icon: 'shield-check', label: 'HTTPS:', description: 'SSL Secured | Firewall' },
    { icon: 'mail', label: '1 Business Email', description: '& CMS ADMIN' },
  ],
  packages: {
    sectionLabel: 'PACKAGES',
    cards: [
      {
        id: 'starter',
        name: 'STARTER',
        pageCount: '1 PAGE',
        icon: 'rocket',
        price: '\u20b15,990',
        isFeatured: false,
        promoBadge: '',
        features: [
          '1 Page Custom Design',
          'Mobile Responsive',
          'Basic SEO Setup',
          'Contact Form Integration',
        ],
      },
      {
        id: 'business',
        name: 'BUSINESS',
        pageCount: '5 PAGE',
        icon: 'building',
        price: '\u20b18,000',
        isFeatured: true,
        promoBadge: '1 MONTH PROMO',
        features: [
          'Up to 5 Pages Custom Design',
          'Mobile Responsive',
          'Basic SEO Setup',
          'Contact Form Integration',
          'CMS Admin Access',
        ],
      },
    ],
  },
  bottomCTA: {
    text: 'NO MONTHLY FEE & FREE MAINTENANCE',
    buttonText: 'MESSAGE US TODAY',
    buttonLink: '#contact',
  },
  footer: {
    contacts: [
      { icon: 'phone', value: '09681302618', href: 'tel:09681302618' },
      { icon: 'mail', value: 'sales@xdigital.com.ph', href: 'mailto:sales@xdigital.com.ph' },
      { icon: 'globe', value: 'https://xdigital.com.ph/', href: 'https://xdigital.com.ph/' },
      {
        icon: 'map-pin',
        value: '5th Flr. Building A, SkyTech IT Park, Mabalacat City Pampanga, Philippines',
        href: '#',
      },
    ],
  },
  animations: {
    entranceAnimations: true,
    cursorGlow: true,
    scrollReveal: true,
    particleVideo: true,
  },
  appearance: {
    primaryColor: '#2dd44a',
    darkMode: true,
    fontFamily: 'Inter',
  },
};

const STORAGE_KEY = 'xdigital_cms_data';
const ADMIN_HASH_KEY = 'xdigital_admin_hash';
const ADMIN_SESSION_KEY = 'xdigital_admin_session';

// Simple hash function for password
function simpleHash(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash;
  }
  return Math.abs(hash).toString(36) + 'x' + str.length.toString(36);
}

interface CMSState {
  data: CMSData;
  isDirty: boolean;
}

type CMSAction =
  | { type: 'UPDATE_FIELD'; path: string; value: unknown }
  | { type: 'UPDATE_SECTION'; section: string; value: unknown }
  | { type: 'SET_DATA'; data: CMSData }
  | { type: 'MARK_SAVED' }
  | { type: 'RESET_DEFAULTS' };

function setNestedValue(obj: Record<string, unknown>, path: string, value: unknown): Record<string, unknown> {
  const keys = path.split('.');
  const result = { ...obj };
  let current: Record<string, unknown> = result;
  for (let i = 0; i < keys.length - 1; i++) {
    current[keys[i]] = { ...(current[keys[i]] as Record<string, unknown>) };
    current = current[keys[i]] as Record<string, unknown>;
  }
  current[keys[keys.length - 1]] = value;
  return result;
}

function cmsReducer(state: CMSState, action: CMSAction): CMSState {
  switch (action.type) {
    case 'UPDATE_FIELD': {
      const newData = setNestedValue(state.data as unknown as Record<string, unknown>, action.path, action.value) as unknown as CMSData;
      return { data: newData, isDirty: true };
    }
    case 'UPDATE_SECTION': {
      return {
        data: { ...state.data, [action.section]: action.value } as CMSData,
        isDirty: true,
      };
    }
    case 'SET_DATA':
      return { data: action.data, isDirty: false };
    case 'MARK_SAVED':
      return { ...state, isDirty: false };
    case 'RESET_DEFAULTS':
      return { data: DEFAULT_DATA, isDirty: true };
    default:
      return state;
  }
}

interface CMSContextType {
  data: CMSData;
  updateField: (path: string, value: unknown) => void;
  updateSection: (section: string, value: unknown) => void;
  resetToDefaults: () => void;
  saveToStorage: () => void;
  loadFromStorage: () => void;
  isDirty: boolean;
}

const CMSContext = createContext<CMSContextType | null>(null);

export function CMSProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cmsReducer, {
    data: DEFAULT_DATA,
    isDirty: false,
  });

  const loadFromStorage = useCallback(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as CMSData;
        // Merge with defaults for any new fields
        const merged = { ...DEFAULT_DATA, ...parsed };
        dispatch({ type: 'SET_DATA', data: merged });
      } else {
        dispatch({ type: 'SET_DATA', data: DEFAULT_DATA });
        localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DATA));
      }
    } catch {
      dispatch({ type: 'SET_DATA', data: DEFAULT_DATA });
    }
  }, []);

  useEffect(() => {
    loadFromStorage();
  }, [loadFromStorage]);

  const updateField = useCallback((path: string, value: unknown) => {
    dispatch({ type: 'UPDATE_FIELD', path, value });
  }, []);

  const updateSection = useCallback((section: string, value: unknown) => {
    dispatch({ type: 'UPDATE_SECTION', section, value });
  }, []);

  const resetToDefaults = useCallback(() => {
    dispatch({ type: 'RESET_DEFAULTS' });
  }, []);

  const saveToStorage = useCallback(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.data));
      dispatch({ type: 'MARK_SAVED' });
    } catch {
      console.error('Failed to save CMS data');
    }
  }, [state.data]);

  return (
    <CMSContext.Provider
      value={{
        data: state.data,
        updateField,
        updateSection,
        resetToDefaults,
        saveToStorage,
        loadFromStorage,
        isDirty: state.isDirty,
      }}
    >
      {children}
    </CMSContext.Provider>
  );
}

export function useCMS() {
  const context = useContext(CMSContext);
  if (!context) throw new Error('useCMS must be used within CMSProvider');
  return context;
}

// Auth hooks and functions
export function useAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return sessionStorage.getItem(ADMIN_SESSION_KEY) === 'authenticated';
  });

  const login = useCallback((password: string): boolean => {
    const storedHash = localStorage.getItem(ADMIN_HASH_KEY);
    const expectedHash = storedHash || simpleHash('admin123');

    if (!storedHash) {
      localStorage.setItem(ADMIN_HASH_KEY, simpleHash('admin123'));
    }

    if (simpleHash(password) === expectedHash) {
      sessionStorage.setItem(ADMIN_SESSION_KEY, 'authenticated');
      setIsAuthenticated(true);
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    setIsAuthenticated(false);
  }, []);

  const changePassword = useCallback((newPassword: string): boolean => {
    if (newPassword.length < 6) return false;
    localStorage.setItem(ADMIN_HASH_KEY, simpleHash(newPassword));
    return true;
  }, []);

  return { isAuthenticated, login, logout, changePassword };
}

export { simpleHash, DEFAULT_DATA };
