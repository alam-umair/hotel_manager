import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Alert,
  ScrollView,
  Modal,
  Image,
  SafeAreaView,
  Dimensions,
} from 'react-native';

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

const SCREEN_WIDTH = Dimensions.get('window').width;

export default function App() {
  const [hotels] = useState(mockHotels);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [budget, setBudget] = useState(500);
  const [selectedHotel, setSelectedHotel] = useState(null);

  const categories = ['All', 'Luxury', 'Budget', 'Beach', 'Mountain'];

  const filterHotels = (search, category) => {
    return hotels.filter(hotel => {
      const matchesSearch = hotel.name.toLowerCase().includes(search.toLowerCase()) ||
        hotel.location.toLowerCase().includes(search.toLowerCase());
      
      let matchesCategory = true;
      if (category !== 'All') {
        switch(category) {
          case 'Luxury': 
            matchesCategory = hotel.rating >= 4.7;
            break;
          case 'Budget': 
            matchesCategory = hotel.pricePerNight < 180;
            break;
          case 'Beach': 
            matchesCategory = hotel.location.toLowerCase().includes('beach') || 
              hotel.location.toLowerCase().includes('bali') || 
              hotel.location.toLowerCase().includes('miami');
            break;
          case 'Mountain': 
            matchesCategory = hotel.location.toLowerCase().includes('mountain') || 
              hotel.location.toLowerCase().includes('aspen');
            break;
        }
      }
      
      return matchesSearch && matchesCategory && hotel.pricePerNight <= budget;
    });
  };

  const filteredHotels = filterHotels(searchQuery, selectedCategory);

  const getBestPrice = (hotel) => {
    return Math.min(...hotel.availableRooms.map(r => r.price));
  };

  const handleBookNow = () => {
    if (!bookingDetails.email || !bookingDetails.firstName || !bookingDetails.lastName) {
      Alert.alert('Missing Information', 'Please fill in all required fields');
      return;
    }

    const numNights = Math.ceil((new Date(checkOutDate) - new Date(checkInDate)) / (1000 * 60 * 60 * 24));
    const selectedRoomPrice = selectedRoom.price;
    const total = selectedRoomPrice * numNights;

    Alert.alert(
      'Booking Confirmed!',
      `Thank you for your booking!\n\n${selectedHotel.name}\nRoom Type: ${selectedRoom.type}\nTotal Price: $${total}\n\nA confirmation email has been sent to ${bookingDetails.email}`,
      [
        { text: 'OK', onPress: () => closeBookingModal() }
      ]
    );
  };

  const closeBookingModal = () => {
    setSelectedHotel(null);
    setBookingDetails({ firstName: '', lastName: '', email: '', phone: '' });
    setSelectedRoom(null);
  };

  const [checkInDate, setCheckInDate] = useState(new Date().toISOString().split('T')[0]);
  const [checkOutDate, setCheckOutDate] = useState(
    new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
  );
  const [bookingDetails, setBookingDetails] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: ''
  });
  const [selectedRoom, setSelectedRoom] = useState(null);

  const renderHotelCard = (hotel) => {
    const bestPrice = getBestPrice(hotel);
    
    return (
      <TouchableOpacity
        style={[styles.card, selectedHotel?.id === hotel.id && styles.selectedCard]}
        onPress={() => setSelectedHotel(hotel)}
      >
        <Image source={{ uri: hotel.image }} style={styles.cardImage} />
        
        <View style={styles.cardContent}>
          {bestPrice < hotel.pricePerNight && (
            <View style={[styles.badge, styles.discountBadge]}>
              <Text style={styles.badgeText}>Best Price!</Text>
            </View>
          )}
          
          <Text style={styles.cardTitle}>{hotel.name}</Text>
          <Text style={styles.cardLocation} numberOfLines={1}>📍 {hotel.location}</Text>
          
          <View style={styles.ratingContainer}>
            <StarIcon rating={hotel.rating} size={16} color="#FFD700" />
            <Text style={styles.rating}>{hotel.rating}</Text>
            <Text style={styles.reviewsText}>({(hotel.reviews/1000).toFixed(1)}k reviews)</Text>
          </View>

          <View style={styles.priceContainer}>
            <Text style={styles.currencySymbol}>$</Text>
            <Text style={styles.price}>{Math.round(bestPrice)}</Text>
            <Text style={styles.priceNight}>/night</Text>
            
            {bestPrice < hotel.pricePerNight && (
              <View style={styles.savingsContainer}>
                <Text style={styles.currencySymbol}>$</Text>
                <Text style={styles.savings}>{hotel.pricePerNight - bestPrice}</Text>
                <Text style={styles.savingsText}>saved!</Text>
              </View>
            )}
          </View>

          <View style={styles.amenitiesContainer}>
            {hotel.amenities.slice(0, 3).map((amenity, index) => (
              <View key={index} style={styles.amenityBadge}>
                <CheckIcon />
                <Text style={styles.amenityText}>{amenity}</Text>
              </View>
            ))}
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const renderHeader = () => (
    <View style={styles.header}>
      <Text style={styles.logoText}>🏨 Hotel Manager</Text>
      <Text style={styles.tagline}>Find, Compare & Book Your Perfect Stay</Text>
    </View>
  );

  const renderSearchAndFilters = () => (
    <View style={styles.searchContainer}>
      <View style={styles.searchBar}>
        <SearchIcon />
        <TextInput
          style={styles.searchInput}
          placeholder="Search hotels by name or location..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          autoCapitalize="none"
        />
      </View>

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
        <WalletIcon />
        <Text style={styles.budgetLabel}>Max Budget:</Text>
        <TextInput
          style={styles.budgetInput}
          type="number"
          value={budget.toString()}
          onChangeText={(text) => setBudget(Math.max(0, parseInt(text) || 0))}
        />
      </View>
    </View>
  );

  const renderFooter = () => (
    <View style={styles.footer}>
      <Text style={styles.footerText}>© 2024 Hotel Manager App</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {renderHeader()}
        
        {renderSearchAndFilters()}

        {filteredHotels.length === 0 ? (
          <View style={styles.noResults}>
            <Text style={styles.noResultsIcon}>🔍</Text>
            <Text style={styles.noResultsText}>No hotels found matching your criteria.</Text>
            <Text style={styles.noResultsHint}>Try adjusting your filters or search query.</Text>
          </View>
        ) : (
          <FlatList
            data={filteredHotels}
            renderItem={({ item }) => renderHotelCard(item)}
            keyExtractor={(item) => item.id}
            numColumns={2}
            columnWrapperStyle={styles.row}
            contentContainerStyle={styles.listContent}
          />
        )}

        {renderFooter()}
      </ScrollView>

      {/* Booking Modal */}
      {selectedHotel && (
        <BookingModal
          hotel={selectedHotel}
          checkInDate={checkInDate}
          checkOutDate={checkOutDate}
          onBook={handleBookNow}
          onClose={closeBookingModal}
        />
      )}
    </SafeAreaView>
  );
}

const BookingModal = ({ hotel, checkInDate, checkOutDate, onBook, onClose }) => {
  const numNights = Math.ceil((new Date(checkOutDate) - new Date(checkInDate)) / (1000 * 60 * 60 * 24));
  
  return (
    <Modal visible={true} animationType="slide">
      <View style={styles.modalOverlay}>
        <View style={styles.modalContainer}>
          {/* Header */}
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>{hotel.name}</Text>
            <TouchableOpacity onPress={onClose}>
              <Text style={styles.closeButton}>✕</Text>
            </TouchableOpacity>
          </View>

          {/* Hotel Image */}
          <Image source={{ uri: hotel.image }} style={styles.modalImage} />

          {/* Room Options */}
          <ScrollView style={styles.roomOptions}>
            {hotel.availableRooms.map((room, index) => (
              <TouchableOpacity
                key={index}
                style={[styles.roomOption, selectedRoom === room && styles.selectedRoom]}
                onPress={() => setSelectedRoom(room)}
              >
                <View style={styles.roomInfo}>
                  <Text style={styles.roomType}>{room.type}</Text>
                  <View style={styles.roomBadges}>
                    <View style={styles.badge}>
                      <Text style={styles.badgeText}>👥 {room.capacity} guests</Text>
                    </View>
                    <View style={styles.badge}>
                      <Text style={styles.badgeText}>{room.size}</Text>
                    </View>
                  </View>
                </View>
                <View style={styles.roomPriceContainer}>
                  <Text style={styles.currencySymbol}>$</Text>
                  <Text style={styles.roomPrice}>{Math.round(room.price)}</Text>
                  <Text style={styles.priceNight}>/night</Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Booking Form */}
          <View style={styles.bookingForm}>
            <Text style={styles.sectionTitle}>Guest Information *</Text>
            
            <View style={styles.formRow}>
              <TextInput
                style={styles.inputHalf}
                placeholder="First Name"
                value={bookingDetails.firstName}
                onChangeText={(text) => setBookingDetails({ ...bookingDetails, firstName: text })}
              />
              <TextInput
                style={styles.inputHalf}
                placeholder="Last Name"
                value={bookingDetails.lastName}
                onChangeText={(text) => setBookingDetails({ ...bookingDetails, lastName: text })}
              />
            </View>

            <TextInput
              style={styles.input}
              placeholder="Email Address *"
              value={bookingDetails.email}
              onChangeText={(text) => setBookingDetails({ ...bookingDetails, email: text })}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <TextInput
              style={styles.input}
              placeholder="Phone Number"
              value={bookingDetails.phone}
              onChangeText={(text) => setBookingDetails({ ...bookingDetails, phone: text })}
              keyboardType="tel"
            />
          </View>

          {/* Dates and Total */}
          <View style={styles.datesContainer}>
            <View style={dates.dateBox}>
              <Text style={dates.dateLabel}>Check-in</Text>
              <Text style={dates.dateValue}>{checkInDate}</Text>
            </View>

            <View style={dates.dateBox}>
              <Text style={dates.dateLabel}>Check-out</Text>
              <Text style={dates.dateValue}>{checkOutDate}</Text>
            </View>

            <View style={dates.totalBox}>
              <Text style={dates.totalLabel}>Total Price</Text>
              <View style={dates.totalAmount}>
                <Text style={dates.currencySymbol}>$</Text>
                <Text style={dates.totalValue}>{Math.round(selectedRoom.price * numNights)}</Text>
              </View>
            </View>
          </View>

          {/* Book Button */}
          <TouchableOpacity 
            style={[styles.bookButton, !bookingDetails.email && styles.bookButtonDisabled]} 
            onPress={handleBookNow}
            disabled={!bookingDetails.email}
          >
            <Text style={styles.bookButtonText}>Book Now - $</Text>
            <Text style={styles.bookButtonText}>{Math.round(selectedRoom.price * numNights)}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

// Icon Components
const SearchIcon = () => (
  <View style={styles.iconContainer}>
    <Text>🔍</Text>
  </View>
);

const WalletIcon = () => (
  <View style={styles.iconContainer}>
    <Text>💰</Text>
  </View>
);

const CheckIcon = () => (
  <View style={styles.checkIcon}>
    <Text>✓</Text>
  </View>
);

const StarIcon = ({ rating, size, color }) => (
  <View style={[styles.starIcon, { width: size, height: size }]} />
);

function handleBookNow() {}

const dates = {};
