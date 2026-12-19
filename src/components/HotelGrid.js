import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import HotelTile from './HotelTile';

export default function HotelGrid({ items, emptyTitle, emptyDescription }) {
  const { width } = useWindowDimensions();
  const tileWidth = width >= 1050 ? '31.8%' : width >= 680 ? '48.5%' : '100%';

  if (items.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyTitle}>{emptyTitle}</Text>
        <Text style={styles.emptyDescription}>{emptyDescription}</Text>
      </View>
    );
  }

  return (
    <View style={styles.grid}>
      {items.map((hotel) => (
        <View key={hotel.id} style={[styles.tile, { width: tileWidth }]}>
          <HotelTile hotel={hotel} />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 18,
  },
  tile: {
    minWidth: 0,
  },
  empty: {
    alignItems: 'center',
    paddingVertical: 42,
    paddingHorizontal: 22,
    borderRadius: 18,
    backgroundColor: '#EFF1EB',
  },
  emptyTitle: {
    color: '#2A3D33',
    fontSize: 18,
    fontWeight: '600',
  },
  emptyDescription: {
    maxWidth: 350,
    marginTop: 8,
    color: '#717770',
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
  },
});
