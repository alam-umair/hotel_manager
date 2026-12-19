import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View, useWindowDimensions } from 'react-native';
import HotelGrid from '../components/HotelGrid';
import SiteLayout, { pageStyles } from '../components/SiteLayout';
import { hotels } from '../lib/hotels';

const categories = ['All stays', 'Beach', 'City', 'Nature'];

function SearchIcon() {
  return (
    <View style={styles.searchIcon}>
      <View style={styles.searchLens} />
      <View style={styles.searchHandle} />
    </View>
  );
}

export default function HomePage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All stays');
  const { width } = useWindowDimensions();
  const isWide = width >= 760;

  const filteredHotels = useMemo(() => {
    const search = query.trim().toLowerCase();
    return hotels.filter((hotel) => {
      const matchesSearch =
        hotel.name.toLowerCase().includes(search) ||
        hotel.location.toLowerCase().includes(search);
      return matchesSearch && (category === 'All stays' || hotel.category === category);
    });
  }, [category, query]);

  return (
    <SiteLayout>
      <View style={[pageStyles.page, isWide && styles.widePage]}>
        <View style={[styles.hero, isWide && styles.heroWide]}>
          <View style={styles.heroCopy}>
            <Text style={pageStyles.eyebrow}>A BETTER WAY TO GET AWAY</Text>
            <Text style={[styles.heroTitle, isWide && styles.heroTitleWide]}>
              Find a stay{'\n'}worth <Text style={styles.heroAccent}>remembering.</Text>
            </Text>
            <Text style={styles.heroDescription}>
              Thoughtfully picked places, for the places you want to be.
            </Text>
          </View>
          {isWide && (
            <View style={styles.heroNote}>
              <Text style={styles.heroNoteNumber}>04</Text>
              <Text style={styles.heroNoteTitle}>places, picked with care</Text>
              <Text style={styles.heroNoteText}>
                Independent stays with a little more soul.
              </Text>
            </View>
          )}
        </View>

        <View style={styles.searchBox}>
          <SearchIcon />
          <TextInput
            accessibilityLabel="Search hotels and destinations"
            autoCapitalize="words"
            onChangeText={setQuery}
            placeholder="Where do you want to go?"
            placeholderTextColor="#8B918B"
            returnKeyType="search"
            style={styles.searchInput}
            value={query}
          />
          {query.length > 0 && (
            <Pressable accessibilityRole="button" onPress={() => setQuery('')}>
              <Text style={styles.clearSearch}>Clear</Text>
            </Pressable>
          )}
        </View>

        <View style={styles.sectionHeading}>
          <View>
            <Text style={pageStyles.eyebrow}>MADE FOR YOUR NEXT CHAPTER</Text>
            <Text style={styles.sectionTitle}>Stays to fall for</Text>
          </View>
          <Text style={styles.count}>{filteredHotels.length.toString().padStart(2, '0')} places</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categories}
        >
          {categories.map((item) => {
            const active = category === item;
            return (
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                key={item}
                onPress={() => setCategory(item)}
                style={[styles.category, active && styles.categoryActive]}
              >
                <Text style={[styles.categoryText, active && styles.categoryTextActive]}>{item}</Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <HotelGrid
          emptyDescription="Try a different place or category to find your perfect stay."
          emptyTitle="No stays found just yet"
          items={filteredHotels}
        />
      </View>
    </SiteLayout>
  );
}

const styles = StyleSheet.create({
  widePage: {
    paddingTop: 46,
  },
  hero: {
    paddingTop: 24,
    paddingBottom: 23,
  },
  heroWide: {
    minHeight: 260,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 26,
    paddingBottom: 30,
  },
  heroCopy: {
    flex: 1,
  },
  heroTitle: {
    color: '#24382F',
    fontSize: 42,
    lineHeight: 47,
    fontWeight: '600',
    letterSpacing: -1.9,
  },
  heroTitleWide: {
    fontSize: 57,
    lineHeight: 62,
  },
  heroAccent: {
    color: '#748B73',
    fontStyle: 'italic',
    fontWeight: '500',
  },
  heroDescription: {
    maxWidth: 350,
    marginTop: 13,
    color: '#717770',
    fontSize: 14,
    lineHeight: 21,
  },
  heroNote: {
    width: 270,
    minHeight: 150,
    justifyContent: 'center',
    marginRight: 30,
    padding: 22,
    borderLeftWidth: 1,
    borderLeftColor: '#D8DED4',
  },
  heroNoteNumber: {
    color: '#748B73',
    fontSize: 42,
    fontWeight: '500',
    letterSpacing: -2,
  },
  heroNoteTitle: {
    marginTop: 4,
    color: '#31463A',
    fontSize: 15,
    fontWeight: '600',
  },
  heroNoteText: {
    maxWidth: 190,
    marginTop: 6,
    color: '#7A8379',
    fontSize: 12,
    lineHeight: 18,
  },
  searchBox: {
    minHeight: 58,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 17,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#E8E7E1',
    backgroundColor: '#FFFFFF',
    shadowColor: '#364739',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.045,
    shadowRadius: 12,
    elevation: 2,
  },
  searchIcon: {
    width: 20,
    height: 20,
    marginRight: 12,
  },
  searchLens: {
    width: 13,
    height: 13,
    borderRadius: 7,
    borderWidth: 1.7,
    borderColor: '#56695D',
  },
  searchHandle: {
    position: 'absolute',
    left: 12,
    top: 12,
    width: 7,
    height: 1.7,
    borderRadius: 1,
    backgroundColor: '#56695D',
    transform: [{ rotate: '45deg' }],
  },
  searchInput: {
    flex: 1,
    minWidth: 0,
    paddingVertical: 15,
    color: '#2D3C32',
    fontSize: 14,
  },
  clearSearch: {
    paddingLeft: 8,
    color: '#718277',
    fontSize: 12,
    fontWeight: '600',
  },
  sectionHeading: {
    marginTop: 38,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    color: '#273A30',
    fontSize: 25,
    fontWeight: '600',
    letterSpacing: -0.7,
  },
  count: {
    paddingBottom: 4,
    color: '#82877F',
    fontSize: 12,
  },
  categories: {
    gap: 8,
    paddingBottom: 17,
  },
  category: {
    paddingVertical: 9,
    paddingHorizontal: 16,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E6E5DF',
    backgroundColor: '#FFFFFF',
  },
  categoryActive: {
    borderColor: '#29483A',
    backgroundColor: '#29483A',
  },
  categoryText: {
    color: '#69736A',
    fontSize: 12,
    fontWeight: '500',
  },
  categoryTextActive: {
    color: '#FFFFFF',
  },
});
