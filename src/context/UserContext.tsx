import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { User, Download, Order } from '@/types';

interface UserContextType {
  user: User | null;
  isLoggedIn: boolean;
  login: (email: string) => void;
  logout: () => void;
  addOrder: (order: Order) => void;
  downloads: Download[];
}

const UserContext = createContext<UserContextType | undefined>(undefined);

const mockDownloads: Download[] = [
  {
    id: 'd1',
    productId: '1',
    productTitle: 'Minimal Dashboard UI Kit',
    licenseType: 'commercial',
    licenseKey: 'DASH-XXXX-YYYY-ZZZZ',
    downloadUrl: '#',
    purchasedAt: '2024-03-10',
    downloadCount: 2,
    maxDownloads: 5,
  },
  {
    id: 'd2',
    productId: '3',
    productTitle: 'The Complete Guide to Product Design',
    licenseType: 'personal',
    licenseKey: 'EBOOK-AAAA-BBBB-CCCC',
    downloadUrl: '#',
    purchasedAt: '2024-03-08',
    downloadCount: 1,
    maxDownloads: 3,
  },
  {
    id: 'd3',
    productId: '4',
    productTitle: 'Ambient Soundscapes Pack',
    licenseType: 'extended',
    licenseKey: 'AUDIO-1111-2222-3333',
    downloadUrl: '#',
    purchasedAt: '2024-03-05',
    downloadCount: 3,
    maxDownloads: 10,
  },
];

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>({
    id: 'u1',
    email: 'creator@example.com',
    name: 'Alex Creator',
    orders: [],
    downloads: mockDownloads,
  });

  const isLoggedIn = user !== null;

  const login = useCallback((email: string) => {
    setUser({
      id: 'u1',
      email,
      name: email.split('@')[0],
      orders: [],
      downloads: mockDownloads,
    });
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const addOrder = useCallback((order: Order) => {
    if (user) {
      setUser({
        ...user,
        orders: [...user.orders, order],
        downloads: [
          ...user.downloads,
          ...order.items.map((item, idx) => ({
            id: `d${Date.now()}-${idx}`,
            productId: item.product.id,
            productTitle: item.product.title,
            licenseType: item.license.type,
            licenseKey: `${item.product.category.toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`,
            downloadUrl: '#',
            purchasedAt: new Date().toISOString().split('T')[0],
            downloadCount: 0,
            maxDownloads: item.license.type === 'extended' ? 10 : item.license.type === 'commercial' ? 5 : 3,
          })),
        ],
      });
    }
  }, [user]);

  const downloads = user?.downloads ?? [];

  const value = useMemo(
    () => ({
      user,
      isLoggedIn,
      login,
      logout,
      addOrder,
      downloads,
    }),
    [user, isLoggedIn, login, logout, addOrder, downloads]
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}
