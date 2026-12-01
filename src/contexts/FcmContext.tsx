import { createContext, useContext, type ReactNode } from 'react';
import type { MessagePayload } from 'firebase/messaging';
import { useFcmNotification } from '../hooks/useFcmNotification';

type FcmContextValue = ReturnType<typeof useFcmNotification>;

const FcmContext = createContext<FcmContextValue | null>(null);

// Single app-wide FCM subscription. useFcmNotification() attaches its own
// onMessage listener on mount — calling the hook again in Navbar/AdminLayout
// instead of reading this context would double every foreground toast/sound
// for the lifetime of the session, since those layouts never unmount.
export const FcmProvider = ({
  children,
  onNewNotification,
}: {
  children: ReactNode;
  onNewNotification?: (payload?: MessagePayload) => void;
}) => {
  const value = useFcmNotification(onNewNotification);
  return <FcmContext.Provider value={value}>{children}</FcmContext.Provider>;
};

export const useFcm = () => {
  const ctx = useContext(FcmContext);
  if (!ctx) {
    throw new Error('useFcm must be used within an FcmProvider');
  }
  return ctx;
};
