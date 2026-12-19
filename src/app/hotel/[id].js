import { Link, router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import SiteLayout, { pageStyles } from '../../components/SiteLayout';
import { useAppData } from '../../context/AppDataContext';
import { hotels } from '../../lib/hotels';

export function generateStaticParams() {
  return hotels.map((hotel) => ({ id: hotel.id }));
}

export default function HotelDetailsPage() {
  const { id, roomId } = useLocalSearchParams();
  const hotel = hotels.find((item) => item.id === String(id));
  const { addBooking, storageError, user } = useAppData();
  const { width } = useWindowDimensions();
  const isWide = width >= 900;
  const [selectedRoomId, setSelectedRoomId] = useState(
    typeof roomId === 'string' ? roomId : '',
  );
  const [isBooking, setIsBooking] = useState(false);
  const [bookingError, setBookingError] = useState('');
  const [bookingComplete, setBookingComplete] = useState(false);

  if (!hotel) {
    return (
      <SiteLayout>
        <View style={[pageStyles.page, pageStyles.narrowPage, styles.missing]}>
          <Text style={pageStyles.pageTitle}>We couldn’t find that stay.</Text>
          <Link href="/stays" style={styles.backLink}>Browse all stays</Link>
        </View>
      </SiteLayout>
    );
  }

  const selectedRoom = hotel.rooms.find((room) => room.id === selectedRoomId);

  const handleBook = async () => {
    setBookingError('');
    if (!selectedRoom) {
      setBookingError('Choose a room before continuing.');
      return;
    }

    if (!user) {
      router.push({
        pathname: '/sign-in',
        params: { next: `/hotel/${hotel.id}?roomId=${encodeURIComponent(selectedRoom.id)}` },
      });
      return;
    }

    setIsBooking(true);
    try {
      await addBooking({
        hotelId: hotel.id,
        hotelName: hotel.name,
        location: hotel.location,
        image: hotel.image,
        roomName: selectedRoom.name,
        nightlyPrice: selectedRoom.price,
      });
      setBookingComplete(true);
    } catch (error) {
      setBookingError(
        error instanceof Error ? error.message : 'Your booking could not be saved.',
      );
    } finally {
      setIsBooking(false);
    }
  };

  return (
    <SiteLayout>
      <View style={pageStyles.page}>
        <View style={[styles.hotelHero, isWide && styles.hotelHeroWide]}>
          <Image source={{ uri: hotel.image }} style={[styles.heroImage, isWide && styles.heroImageWide]} />
          <View style={styles.hotelIntro}>
            <Text style={pageStyles.eyebrow}>{hotel.tag}</Text>
            <Text style={pageStyles.pageTitle}>{hotel.name}</Text>
            <Text style={styles.location}>{hotel.location}</Text>
            <View style={styles.rating}>
              <Text style={styles.star}>★</Text>
              <Text style={styles.ratingText}>{hotel.rating}</Text>
              <Text style={styles.reviewText}>({hotel.reviews} guest reviews)</Text>
            </View>
            <Text style={styles.description}>{hotel.description}</Text>
          </View>
        </View>

        <View style={[styles.detailsLayout, isWide && styles.detailsLayoutWide]}>
          <View style={styles.amenitiesSection}>
            <Text style={pageStyles.sectionTitle}>A few thoughtful details</Text>
            <View style={styles.amenities}>
              {hotel.amenities.map((amenity) => (
                <View key={amenity} style={styles.amenity}>
                  <Text style={styles.amenityCheck}>✓</Text>
                  <Text style={styles.amenityText}>{amenity}</Text>
                </View>
              ))}
            </View>
            <View style={styles.aboutPanel}>
              <Text style={styles.aboutTitle}>About this stay</Text>
              <Text style={pageStyles.bodyText}>{hotel.description}</Text>
              <Text style={[pageStyles.bodyText, styles.demoNotice]}>
                Room prices are per night. This demo booking does not process a payment.
              </Text>
            </View>
          </View>

          <View style={styles.roomsPanel}>
            <Text style={styles.roomsTitle}>Choose your room</Text>
            <Text style={styles.roomsSubtitle}>Every room includes the haven essentials.</Text>
            <View style={styles.rooms}>
              {hotel.rooms.map((room) => {
                const isSelected = selectedRoomId === room.id;
                return (
                  <Pressable
                    accessibilityRole="radio"
                    accessibilityState={{ selected: isSelected }}
                    key={room.id}
                    onPress={() => {
                      setSelectedRoomId(room.id);
                      setBookingError('');
                      setBookingComplete(false);
                    }}
                    style={[styles.roomOption, isSelected && styles.roomOptionSelected]}
                  >
                    <View style={styles.roomCopy}>
                      <Text style={styles.roomName}>{room.name}</Text>
                      <Text style={styles.roomMeta}>
                        {room.size} · Up to {room.guests} guests
                      </Text>
                    </View>
                    <View style={styles.roomPriceBlock}>
                      <Text style={styles.roomPrice}>${room.price}</Text>
                      <Text style={styles.roomNight}>/ night</Text>
                    </View>
                  </Pressable>
                );
              })}
            </View>
            {storageError ? <Text style={pageStyles.errorText}>{storageError}</Text> : null}
            {bookingError ? <Text style={pageStyles.errorText}>{bookingError}</Text> : null}
            {bookingComplete ? (
              <View style={styles.successPanel}>
                <Text style={styles.successText}>Your demo booking is saved.</Text>
                <Link href="/bookings" style={styles.bookingsLink}>View my bookings</Link>
              </View>
            ) : (
              <Pressable
                accessibilityRole="button"
                disabled={isBooking}
                onPress={handleBook}
                style={[pageStyles.primaryButton, isBooking && styles.disabledButton]}
              >
                <Text style={pageStyles.primaryButtonText}>
                  {isBooking ? 'Saving booking…' : user ? 'Book this room' : 'Sign in to book'}
                </Text>
              </Pressable>
            )}
            {!user ? (
              <Text style={pageStyles.helperText}>Demo bookings are saved to the demo admin account.</Text>
            ) : null}
          </View>
        </View>
      </View>
    </SiteLayout>
  );
}

const styles = StyleSheet.create({
  missing: {
    minHeight: 340,
    justifyContent: 'center',
  },
  backLink: {
    marginTop: 16,
    color: '#496B56',
    fontSize: 14,
    fontWeight: '600',
  },
  hotelHero: {
    gap: 23,
  },
  hotelHeroWide: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 38,
  },
  heroImage: {
    width: '100%',
    height: 245,
    borderRadius: 19,
    backgroundColor: '#E5E8E2',
  },
  heroImageWide: {
    width: '54%',
    height: 365,
  },
  hotelIntro: {
    flex: 1,
  },
  location: {
    marginTop: 8,
    color: '#777F76',
    fontSize: 14,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 12,
  },
  star: {
    color: '#B88845',
    fontSize: 14,
  },
  ratingText: {
    color: '#3D493F',
    fontSize: 13,
    fontWeight: '600',
  },
  reviewText: {
    color: '#858B82',
    fontSize: 12,
  },
  description: {
    maxWidth: 520,
    marginTop: 17,
    color: '#687269',
    fontSize: 14,
    lineHeight: 23,
  },
  detailsLayout: {
    gap: 24,
    marginTop: 40,
  },
  detailsLayoutWide: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  amenitiesSection: {
    flex: 1,
    minWidth: 0,
  },
  amenities: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 11,
  },
  amenity: {
    minWidth: '46%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 7,
  },
  amenityCheck: {
    color: '#66816D',
    fontSize: 14,
    fontWeight: '700',
  },
  amenityText: {
    flexShrink: 1,
    color: '#58655A',
    fontSize: 13,
  },
  aboutPanel: {
    marginTop: 26,
    padding: 21,
    borderRadius: 16,
    backgroundColor: '#EFF1EB',
  },
  aboutTitle: {
    marginBottom: 8,
    color: '#2A3D33',
    fontSize: 16,
    fontWeight: '600',
  },
  demoNotice: {
    marginTop: 10,
    fontSize: 12,
  },
  roomsPanel: {
    flex: 1,
    minWidth: 0,
    padding: 21,
    borderWidth: 1,
    borderColor: '#E8E8E1',
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
  },
  roomsTitle: {
    color: '#2A3D33',
    fontSize: 19,
    fontWeight: '600',
  },
  roomsSubtitle: {
    marginTop: 5,
    color: '#81877F',
    fontSize: 12,
  },
  rooms: {
    gap: 10,
    marginTop: 16,
    marginBottom: 16,
  },
  roomOption: {
    minHeight: 72,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    padding: 13,
    borderWidth: 1,
    borderColor: '#E6E7E1',
    borderRadius: 12,
  },
  roomOptionSelected: {
    borderColor: '#6E8A72',
    backgroundColor: '#F3F6F0',
  },
  roomCopy: {
    flex: 1,
    minWidth: 0,
  },
  roomName: {
    color: '#36473A',
    fontSize: 13,
    fontWeight: '600',
  },
  roomMeta: {
    marginTop: 4,
    color: '#81877F',
    fontSize: 11,
  },
  roomPriceBlock: {
    alignItems: 'flex-end',
  },
  roomPrice: {
    color: '#29483A',
    fontSize: 15,
    fontWeight: '700',
  },
  roomNight: {
    color: '#858B82',
    fontSize: 10,
  },
  successPanel: {
    gap: 8,
    padding: 13,
    borderRadius: 11,
    backgroundColor: '#EFF5EF',
  },
  successText: {
    color: '#385D40',
    fontSize: 13,
    fontWeight: '600',
  },
  bookingsLink: {
    color: '#385D40',
    fontSize: 12,
    fontWeight: '600',
  },
  disabledButton: {
    opacity: 0.65,
  },
});
