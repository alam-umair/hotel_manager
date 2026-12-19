import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput, Alert, ScrollView, ActivityIndicator, Modal } from 'react-native';
import * as Font from 'expo-font';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Mock data for hotels
const mockHotels = [
  {
    id: '1',
    name: 'Grand Plaza Hotel',
    location: 'Downtown, Manhattan',
    rating: 4.5,
    reviews: 2387,
    pricePerNight: 199,
    image: 'https://images.unsplash.com/photo-1566073771258-1a30eac4adb0?w=400&h=300&fit=crop',
    amenities: ['Free Wi-Fi', 'Pool', 'Gym', 'Restaurant', 'Spa'],
    availableRooms: [
      { type: 'Deluxe King', price: 199, capacity: 2, size: '50 sqm' },
      { type: 'Executive Suite', price: 249, capacity: 3, size: '75 sqm' },
      { type: 'Presidential Suite', price: 499, capacity: 6, size: '150 sqm' }
    ]
  },
  {
    id: '2',
    name: 'Seaside Resort & Spa',
    location: 'Miami Beach, Florida',
    rating: 4.8,
    reviews: 1892,
    pricePerNight: 279,
    image: 'https://images.unsplash.com/photo-1520250497591-112fd20e0f3a?w=400&h=300&fit=crop',
    amenities: ['Free Wi-Fi', 'Pool', 'Beach Access', 'Spa', 'Water Sports'],
    availableRooms: [
      { type: 'Ocean View Room', price: 279, capacity: 2, size: '45 sqm' },
      { type: 'Penthouse Suite', price: 699, capacity: 4, size: '120 sqm' }
    ]
  },
  {
    id: '3',
    name: 'Mountain Lodge Retreat',
    location: 'Aspen, Colorado',
    rating: 4.7,
    reviews: 1567,
    pricePerNight: 329,
    image: 'https://images.unsplash.com/photo-1582719508461-905c67397b03?w=400&h=300&fit=crop',
    amenities: ['Free Wi-Fi', 'Ski-in/Ski-out', 'Hot Tub', 'Restaurant', 'Fireplace'],
    availableRooms: [
      { type: 'Cozy Cabin', price: 329, capacity: 2, size: '60 sqm' },
      { type: 'Family Suite', price: 479, capacity: 5, size: '90 sqm' }
    ]
  },
  {
    id: '4',
    name: 'Urban Boutique Hotel',
    location: 'Chicago, Illinois',
    rating: 4.3,
    reviews: 1234,
    pricePerNight: 159,
    image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&h=300&fit=crop',
    amenities: ['Free Wi-Fi', 'Bar', 'Restaurant', 'Concierge'],
    availableRooms: [
      { type: 'Standard Room', price: 159, capacity: 2, size: '35 sqm' },
      { type: 'Junior Suite', price: 219, capacity: 2, size: '55 sqm' }
    ]
  },
  {
    id: '5',
    name: 'Tropical Paradise Hotel',
    location: 'Bali, Indonesia',
    rating: 4.9,
    reviews: 3456,
    pricePerNight: 219,
    image: 'https://images.unsplash.com/photo-1571003123894-1ae20e445b2d?w=400&h=300&fit=crop',
    amenities: ['Free Wi-Fi', 'Pool', 'Beach Access', 'Spa', 'Restaurant'],
    availableRooms: [
      { type: 'Garden Villa', price: 219, capacity: 2, size: '50 sqm' },
      { type: 'Ocean Villa', price: 349, capacity: 2, size: '70 sqm' }
    ]
  },
  {
    id: '6',
    name: 'Historic Downtown Inn',
    location: 'New Orleans, Louisiana',
    rating: 4.4,
    reviews: 987,
    pricePerNight: 139,
    image: 'https://images.unsplash.com/photo-1560184897-ae85f38ab2b9?w=400&h=300&fit=crop',
    amenities: ['Free Wi-Fi', 'Breakfast', 'Garden'],
    availableRooms: [
      { type: 'Classic Room', price: 139, capacity: 2, size: '30 sqm' },
      { type: 'Deluxe Suite', price: 189, capacity: 3, size: '50 sqm' }
    ]
  }
];

export default function App() {
  const [hotels, setHotels] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [budget, setBudget] = useState(500);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [checkInDate, setCheckInDate] = useState(new Date().toISOString().split('T')[0]);
  const [checkOutDate, setCheckOutDate] = useState(
    new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
  );
  const [isBookingModalVisible, setIsBookingModalVisible] = useState(false);
  const [bookingDetails, setBookingDetails] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: ''
  });

  // Load fonts and initialize async storage
  useEffect(() => {
    (async () => {
      await Font.loadAsync({
        ...require('./assets/fonts/Poppins-Regular.ttf'),
        ...require('./assets/fonts/Poppins-Bold.ttf'),
      });
      await AsyncStorage.setItem('hotelAppVersion', '1.0.0');
    })();
  }, []);

  const loadHotels = async () => {
    setIsLoading(true);
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 800));
    setHotels(mockHotels);
    setIsLoading(false);
  };

  useEffect(() => {
    loadHotels();
  }, []);

  const categories = ['All', 'Luxury', 'Budget', 'Beach', 'Mountain'];

  const filterHotels = (search, category) => {
    return hotels.filter(hotel => {
      const matchesSearch = hotel.name.toLowerCase().includes(search.toLowerCase()) ||
        hotel.location.toLowerCase().includes(search.toLowerCase());
      
      let matchesCategory = true;
      if (category !== 'All') {
        switch(category) {
          case 'Luxury': return hotel.rating >= 4.7;
          case 'Budget': return hotel.pricePerNight < 180;
          case 'Beach': return hotel.location.toLowerCase().includes('beach') || 
            hotel.location.toLowerCase().includes('bali') || 
            hotel.location.toLowerCase().includes('miami');
          case 'Mountain': return hotel.location.toLowerCase().includes('mountain') || 
            hotel.location.toLowerCase().includes('aspen');
        }
      }
      return matchesSearch && (category === 'All' || matchesCategory);
    });
  };

  const filteredHotels = filterHotels(searchQuery, selectedCategory);

  const getPriceComparison = () => {
    if (selectedHotel) {
      return {
        currentPrice: selectedHotel.pricePerNight,
        bestAvailable: Math.min(...selectedHotel.availableRooms.map(r => r.price)),
        savings: Math.max(0, selectedHotel.pricePerNight - 
          Math.min(...selectedHotel.availableRooms.map(r => r.price)))
      };
    }
    return null;
  };

  const handleBookNow = () => {
    if (!bookingDetails.email || !bookingDetails.firstName || !bookingDetails.lastName) {
      Alert.alert('Missing Information', 'Please fill in all required fields');
      return;
    }

    // Calculate booking total
    const numNights = new Date(checkOutDate) - new Date(checkInDate);
    const numNightsDays = Math.ceil(numNights / (1000 * 60 * 60 * 24));
    const selectedRoomPrice = selectedRoom.price;
    const total = selectedRoomPrice * numNightsDays;

    Alert.alert(
      'Booking Confirmed!',
      `Thank you for your booking!\n\n${selectedHotel.name}\nRoom Type: ${selectedRoom.type}\nTotal Price: $${total}\n\nA confirmation email has been sent to ${bookingDetails.email}`,
      [
        { text: 'OK', onPress: () => closeBookingModal() }
      ]
    );
  };

  const closeBookingModal = () => {
    setIsBookingModalVisible(false);
    setBookingDetails({ firstName: '', lastName: '', email: '', phone: '' });
    setSelectedHotel(null);
    setSelectedRoom(null);
  };

  const renderPriceBadge = (hotel) => {
    const bestPrice = Math.min(...hotel.availableRooms.map(r => r.price));
    const discountPercentage = Math.round(
      ((hotel.pricePerNight - bestPrice) / hotel.pricePerNight) * 100
    );

    if (discountPercentage > 0) {
      return (
        <View style={styles.priceBadge}>
          <Text style={styles.priceBadgeText}>{discountPercentage}% SAVE</Text>
        </View>
      );
    }
    return null;
  };

  const renderHotel = ({ item }) => (
    <TouchableOpacity
      style={[styles.card, selectedHotel?.id === item.id && styles.selectedCard]}
      onPress={() => setSelectedHotel(item)}
    >
      {renderPriceBadge(item)}
      
      <Image source={{ uri: item.image }} style={styles.cardImage} />
      
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle}>{item.name}</Text>
        <Text style={styles.cardLocation} numberOfLines={1}>📍 {item.location}</Text>
        
        <View style={styles.ratingContainer}>
          <StarIcon rating={item.rating} size={16} color="#FFD700" />
          <Text style={styles.ratingText}>{item.rating}</Text>
          <Text style={styles.reviewsText}>({item.reviews.toLocaleString()} reviews)</Text>
        </View>

        <View style={styles.priceContainer}>
          <Text style={styles.currencySymbol}>$</Text>
          <Text style={styles.price}>{Math.min(...item.availableRooms.map(r => r.price)).toLocaleString()}</Text>
          <Text style={styles.priceNight}>/night</Text>
        </View>

        <View style={styles.amenitiesContainer}>
          {item.amenities.slice(0, 3).map((amenity, index) => (
            <View key={index} style={styles.amenityBadge}>
              <Text style={styles.amenityText}>{amenity}</Text>
            </View>
          ))}
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logoText}>🏨 Hotel Manager</Text>
        <Text style={styles.tagline}>Find, Compare & Book Your Perfect Stay</Text>
      </View>

      {/* Search and Filters */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search hotels by name or location..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              style={[styles.categoryChip, selectedCategory === category && styles.selectedChip]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text style={[styles.categoryText, selectedCategory === category && styles.selectedCategoryText]}>
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.budgetContainer}>
          <Text style={styles.budgetLabel}>Max Budget:</Text>
          <TextInput
            style={styles.budgetInput}
            type="number"
            value={budget.toString()}
            onChangeText={(text) => setBudget(Math.max(0, parseInt(text) || 0))}
          />
          <Text style={styles.currencySymbol}>$</Text>
        </View>
      </View>

      {/* Hotel List */}
      {isLoading ? (
        <ActivityIndicator size="large" color="#667eea" style={{ marginTop: 20 }} />
      ) : (
        <FlatList
          data={filteredHotels}
          renderItem={renderHotel}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          numColumns={2}
          columnWrapperStyle={styles.row}
        />
      )}

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>© 2024 Hotel Manager App. All rights reserved.</Text>
      </View>
    </ScrollView>
  );
}

function Image(props) {
  return React.createElement('Image', props);
}
