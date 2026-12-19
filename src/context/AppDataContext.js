import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const BOOKINGS_KEY = 'haven:demo-bookings';
const SESSION_KEY = 'haven:demo-session';
const DEMO_ADMIN_EMAIL = 'admin@haven.com';
const DEMO_ADMIN_PASSWORD = 'admin';

const AppDataContext = createContext(null);

export function AppDataProvider({ children }) {
  const [bookings, setBookings] = useState([]);
  const [user, setUser] = useState(null);
  const [isReady, setIsReady] = useState(false);
  const [storageError, setStorageError] = useState('');

  useEffect(() => {
    let active = true;

    async function loadLocalData() {
      try {
        const [storedBookings, storedSession] = await Promise.all([
          AsyncStorage.getItem(BOOKINGS_KEY),
          AsyncStorage.getItem(SESSION_KEY),
        ]);
        const parsedBookings = storedBookings ? JSON.parse(storedBookings) : [];
        if (!Array.isArray(parsedBookings)) {
          throw new Error('Saved booking data is not in the expected format.');
        }

        if (active) {
          setBookings(parsedBookings);
          if (storedSession === DEMO_ADMIN_EMAIL) {
            setUser({ name: 'Admin', email: DEMO_ADMIN_EMAIL });
          }
        }
      } catch (error) {
        if (active) {
          setStorageError(
            error instanceof Error ? error.message : 'Could not load saved demo data.',
          );
        }
      } finally {
        if (active) {
          setIsReady(true);
        }
      }
    }

    loadLocalData();
    return () => {
      active = false;
    };
  }, []);

  const signIn = useCallback(async (email, password) => {
    const normalizedEmail = email.trim().toLowerCase();
    if (normalizedEmail !== DEMO_ADMIN_EMAIL || password !== DEMO_ADMIN_PASSWORD) {
      return false;
    }

    await AsyncStorage.setItem(SESSION_KEY, DEMO_ADMIN_EMAIL);
    setStorageError('');
    setUser({ name: 'Admin', email: DEMO_ADMIN_EMAIL });
    return true;
  }, []);

  const signOut = useCallback(async () => {
    await AsyncStorage.removeItem(SESSION_KEY);
    setUser(null);
  }, []);

  const addBooking = useCallback(async (bookingDetails) => {
    if (!user) {
      throw new Error('Sign in as the demo admin before booking a room.');
    }

    const booking = {
      ...bookingDetails,
      id: `${Date.now()}`,
      accountEmail: user.email,
      bookedAt: new Date().toISOString(),
    };
    const nextBookings = [booking, ...bookings];
    await AsyncStorage.setItem(BOOKINGS_KEY, JSON.stringify(nextBookings));
    setBookings(nextBookings);
    setStorageError('');
    return booking;
  }, [bookings, user]);

  const value = useMemo(
    () => ({
      addBooking,
      bookings,
      isReady,
      signIn,
      signOut,
      storageError,
      user,
    }),
    [addBooking, bookings, isReady, signIn, signOut, storageError, user],
  );

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}

export function useAppData() {
  const context = useContext(AppDataContext);
  if (!context) {
    throw new Error('useAppData must be used within an AppDataProvider.');
  }
  return context;
}
