import { Link } from 'expo-router';
import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';

export default function HotelTile({ hotel }) {
  const [isSaved, setIsSaved] = useState(false);
  const { width } = useWindowDimensions();
  const imageHeight = width >= 760 ? 230 : 205;

  return (
    <View style={styles.card}>
      <Link href={{ pathname: '/hotel/[id]', params: { id: hotel.id } }} asChild>
        <Pressable accessibilityRole="link" style={styles.cardLink}>
          <View style={[styles.imageWrap, { height: imageHeight }]}>
            <Image source={{ uri: hotel.image }} style={styles.image} />
            <View style={styles.tag}>
              <Text style={styles.tagText}>{hotel.tag}</Text>
            </View>
          </View>
          <View style={styles.details}>
            <View style={styles.topLine}>
              <View style={styles.nameBlock}>
                <Text style={styles.name}>{hotel.name}</Text>
                <Text style={styles.location}>{hotel.location}</Text>
              </View>
              <View style={styles.rating}>
                <Text style={styles.star}>★</Text>
                <Text style={styles.ratingText}>{hotel.rating}</Text>
              </View>
            </View>
            <View style={styles.bottomLine}>
              <Text style={styles.reviews}>{hotel.reviews} thoughtful reviews</Text>
              <Text style={styles.price}>${hotel.price}<Text style={styles.perNight}> / night</Text></Text>
            </View>
          </View>
        </Pressable>
      </Link>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={isSaved ? `Remove ${hotel.name} from saved stays` : `Save ${hotel.name}`}
        accessibilityState={{ selected: isSaved }}
        onPress={() => setIsSaved((saved) => !saved)}
        style={styles.saveButton}
      >
        <Text style={[styles.heart, isSaved && styles.heartSaved]}>{isSaved ? '♥' : '♡'}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    position: 'relative',
    overflow: 'hidden',
    borderRadius: 19,
    borderWidth: 1,
    borderColor: '#EEEEE9',
    backgroundColor: '#FFFFFF',
  },
  cardLink: {
    display: 'flex',
  },
  imageWrap: {
    position: 'relative',
    backgroundColor: '#E5E8E2',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  tag: {
    position: 'absolute',
    top: 14,
    left: 14,
    paddingVertical: 7,
    paddingHorizontal: 10,
    borderRadius: 7,
    backgroundColor: 'rgba(255,255,255,0.94)',
  },
  tagText: {
    color: '#385345',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1,
  },
  saveButton: {
    position: 'absolute',
    top: 11,
    right: 12,
    width: 37,
    height: 37,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.94)',
  },
  heart: {
    color: '#48594E',
    fontSize: 24,
    lineHeight: 28,
  },
  heartSaved: {
    color: '#B65F53',
  },
  details: {
    paddingHorizontal: 16,
    paddingTop: 15,
    paddingBottom: 14,
  },
  topLine: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
  },
  nameBlock: {
    flex: 1,
  },
  name: {
    color: '#2B3D32',
    fontSize: 17,
    fontWeight: '600',
  },
  location: {
    marginTop: 4,
    color: '#838980',
    fontSize: 12,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingTop: 2,
  },
  star: {
    color: '#B88845',
    fontSize: 13,
  },
  ratingText: {
    color: '#3D493F',
    fontSize: 12,
    fontWeight: '600',
  },
  bottomLine: {
    marginTop: 15,
    paddingTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#F0F0EB',
  },
  reviews: {
    color: '#8B8E86',
    fontSize: 11,
  },
  price: {
    color: '#29483A',
    fontSize: 16,
    fontWeight: '700',
  },
  perNight: {
    color: '#858B82',
    fontSize: 11,
    fontWeight: '400',
  },
});
