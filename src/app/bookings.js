import { Link, router } from 'expo-router';
import { Image, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { useState } from 'react';
import SiteLayout, { pageStyles } from '../components/SiteLayout';
import { useAppData } from '../context/AppDataContext';

export default function BookingsPage() {
  const { bookings, isReady, signOut, storageError, user } = useAppData();
  const { width } = useWindowDimensions();
  const isWide = width >= 900;
  const [signOutError, setSignOutError] = useState('');
  const userBookings = user
    ? bookings.filter((booking) => booking.accountEmail === user.email)
    : [];
  const bookingWidth = width >= 1050 ? '48.5%' : '100%';

  const handleSignOut = async () => {
    setSignOutError('');
    try {
      await signOut();
      router.replace('/sign-in');
    } catch (error) {
      setSignOutError(error instanceof Error ? error.message : 'Could not sign out.');
    }
  };

  return (
    <SiteLayout>
      <View style={pageStyles.page}>
        <View style={styles.headingRow}>
          <View style={styles.headingCopy}>
            <Text style={pageStyles.eyebrow}>YOUR HAVEN</Text>
            <Text style={pageStyles.pageTitle}>My bookings</Text>
            <Text style={pageStyles.pageDescription}>
              Your upcoming stays, all in one place.
            </Text>
          </View>
          {user ? (
            <Pressable accessibilityRole="button" onPress={handleSignOut} style={styles.signOutButton}>
              <Text style={styles.signOutText}>Sign out</Text>
            </Pressable>
          ) : null}
        </View>

        {storageError ? (
          <Text style={[pageStyles.errorText, styles.storageError]}>{storageError}</Text>
        ) : null}
        {signOutError ? <Text style={pageStyles.errorText}>{signOutError}</Text> : null}
        {!isReady ? (
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>Loading your bookings…</Text>
          </View>
        ) : !user ? (
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>Sign in to see your bookings</Text>
            <Text style={styles.emptyText}>Demo bookings are saved to the demo admin account.</Text>
            <Link href="/sign-in" asChild>
              <Pressable accessibilityRole="link" style={pageStyles.primaryButton}>
                <Text style={pageStyles.primaryButtonText}>Sign in</Text>
              </Pressable>
            </Link>
          </View>
        ) : userBookings.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>No stays booked yet</Text>
            <Text style={styles.emptyText}>Find a place you love and your demo booking will show up here.</Text>
            <Link href="/stays" asChild>
              <Pressable accessibilityRole="link" style={pageStyles.primaryButton}>
                <Text style={pageStyles.primaryButtonText}>Explore our stays</Text>
              </Pressable>
            </Link>
          </View>
        ) : (
          <>
            <View style={[styles.bookingsList, isWide && styles.bookingsListWide]}>
              {userBookings.map((booking) => (
                <View key={booking.id} style={[styles.bookingCard, isWide && { width: bookingWidth }]}>
                  <Image source={{ uri: booking.image }} style={styles.bookingImage} />
                  <View style={styles.bookingDetails}>
                    <View style={styles.status}>
                      <Text style={styles.statusText}>DEMO BOOKING</Text>
                    </View>
                    <Text style={styles.hotelName}>{booking.hotelName}</Text>
                    <Text style={styles.location}>{booking.location}</Text>
                    <Text style={styles.roomName}>{booking.roomName}</Text>
                    <View style={styles.bookingBottom}>
                      <Text style={styles.bookedAt}>
                        Booked {new Date(booking.bookedAt).toLocaleDateString()}
                      </Text>
                      <Text style={styles.price}>${booking.nightlyPrice} / night</Text>
                    </View>
                  </View>
                </View>
              ))}
            </View>
            <Text style={pageStyles.helperText}>
              These demo bookings are saved locally on this device. No payment was taken.
            </Text>
          </>
        )}
      </View>
    </SiteLayout>
  );
}

const styles = StyleSheet.create({
  headingRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 16,
  },
  headingCopy: {
    flex: 1,
  },
  signOutButton: {
    marginTop: 1,
    paddingVertical: 9,
    paddingHorizontal: 13,
    borderWidth: 1,
    borderColor: '#DADDD5',
    borderRadius: 22,
  },
  signOutText: {
    color: '#52665A',
    fontSize: 12,
    fontWeight: '600',
  },
  empty: {
    alignItems: 'center',
    gap: 11,
    marginTop: 30,
    paddingVertical: 42,
    paddingHorizontal: 20,
    borderRadius: 18,
    backgroundColor: '#EFF1EB',
  },
  emptyTitle: {
    color: '#2A3D33',
    fontSize: 17,
    fontWeight: '600',
    textAlign: 'center',
  },
  emptyText: {
    maxWidth: 340,
    color: '#717770',
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
  },
  bookingsList: {
    gap: 15,
    marginTop: 28,
    marginBottom: 16,
  },
  bookingsListWide: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  bookingCard: {
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E8E8E1',
    borderRadius: 17,
    backgroundColor: '#FFFFFF',
  },
  bookingImage: {
    width: '100%',
    height: 180,
    backgroundColor: '#E5E8E2',
  },
  bookingDetails: {
    padding: 17,
  },
  status: {
    alignSelf: 'flex-start',
    paddingVertical: 6,
    paddingHorizontal: 9,
    borderRadius: 7,
    backgroundColor: '#EFF5EF',
  },
  statusText: {
    color: '#496B50',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  hotelName: {
    marginTop: 12,
    color: '#2A3D33',
    fontSize: 17,
    fontWeight: '600',
  },
  location: {
    marginTop: 4,
    color: '#81877F',
    fontSize: 12,
  },
  roomName: {
    marginTop: 12,
    color: '#59665C',
    fontSize: 13,
  },
  bookingBottom: {
    marginTop: 13,
    paddingTop: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: '#F0F0EB',
  },
  bookedAt: {
    color: '#888E85',
    fontSize: 11,
  },
  price: {
    color: '#29483A',
    fontSize: 12,
    fontWeight: '700',
  },
  storageError: {
    marginTop: 16,
  },
});
