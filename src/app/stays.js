import { useMemo, useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import HotelGrid from '../components/HotelGrid';
import SiteLayout, { pageStyles } from '../components/SiteLayout';
import { hotels } from '../lib/hotels';

export default function StaysPage() {
  const [query, setQuery] = useState('');
  const filteredHotels = useMemo(() => {
    const search = query.trim().toLowerCase();
    return hotels.filter(
      (hotel) =>
        hotel.name.toLowerCase().includes(search) ||
        hotel.location.toLowerCase().includes(search),
    );
  }, [query]);

  return (
    <SiteLayout>
      <View style={pageStyles.page}>
        <View style={styles.heading}>
          <View>
            <Text style={pageStyles.eyebrow}>THE HAVEN COLLECTION</Text>
            <Text style={pageStyles.pageTitle}>Our stays</Text>
            <Text style={pageStyles.pageDescription}>
              A small collection of places to make a little more of your time away.
            </Text>
          </View>
          <Text style={styles.count}>{filteredHotels.length.toString().padStart(2, '0')} places</Text>
        </View>
        <TextInput
          accessibilityLabel="Search our stays"
          autoCapitalize="words"
          onChangeText={setQuery}
          placeholder="Search by hotel or destination"
          placeholderTextColor="#8B918B"
          style={[pageStyles.textInput, styles.searchInput]}
          value={query}
        />
        <HotelGrid
          emptyDescription="Try another hotel name or destination."
          emptyTitle="No stays match that search"
          items={filteredHotels}
        />
      </View>
    </SiteLayout>
  );
}

const styles = StyleSheet.create({
  heading: {
    marginBottom: 23,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 18,
  },
  count: {
    paddingBottom: 5,
    color: '#82877F',
    fontSize: 12,
  },
  searchInput: {
    marginBottom: 20,
  },
});
