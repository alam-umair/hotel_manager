# Hotel Manager App 🏨

A modern React Native mobile application built with Expo that helps users discover, compare, and book hotels across various destinations. This app provides an intuitive interface for exploring hotel options based on location, price range, ratings, and amenities.

## Table of Contents

- [Features](#features)
- [Technologies Used](#technologies-used)
- [Project Structure](#project-structure)
- [How to Run](#how-to-run)
- [Usage Guide](#usage-guide)
- [Screenshots](#screenshots)
- [API Endpoints](#api-endpoints)
- [Contributing](#contributing)
- [License](#license)

## Features

### 🎯 Core Functionality
- **Hotel Discovery**: Browse a curated list of hotels with detailed information including ratings, reviews, and amenities
- **Smart Filtering**: Filter hotels by categories (Luxury, Budget, Beach, Mountain) and custom price ranges
- **Search Capability**: Real-time search by hotel name or location
- **Price Comparison**: View available room types and their prices for the same property
- **Booking System**: Complete booking workflow with guest information collection
- **Responsive Design**: Works seamlessly on iOS, Android, and Web platforms

### 📊 Key Metrics Displayed
- Hotel ratings (out of 5 stars)
- Number of reviews
- Price per night
- Room capacity and size
- Available amenities
- Location details

### 💼 Business Logic
- Category-based filtering:
  - **Luxury**: Hotels with rating ≥ 4.7
  - **Budget**: Hotels under $180/night
  - **Beach**: Properties near beach locations (Miami, Bali)
  - **Mountain**: Mountain retreats (Aspen, etc.)
- Price badge calculations for special offers
- Booking confirmation with total cost calculation

## Technologies Used

| Technology | Version | Purpose |
|------------|---------|---------|
| React Native | 0.88.2 | Cross-platform mobile development |
| Expo | ~58.1.4 | Development environment and build tooling |
| React | 19.3.0 | JavaScript library for building UI |
| AsyncStorage | 2.2.0 | Local data persistence |
| ESLint | ^9.0.0 | Code linting |

### Key Dependencies
- `@react-native-async-storage/async-storage`: For persistent local storage
- `expo-router`: Navigation and routing
- `expo-status-bar`: Access status bar information
- `expo-linking`: Deep linking support
- `expo-constants`: Application configuration

## Project Structure

```
hotel-manager/
├── .expo/              # Expo configuration files
├── .git/              # Git repository
├── AGENTS.md          # Agent-specific instructions
├── App.jsx            # Main application component
├── AppComplete.jsx    # Complete version of the app
├── LICENSE            # License file
├── app.json           # Expo configuration
├── assets/            # Static assets (icons, images)
│   ├── android-icon-*.png
│   └── favicon.png
├── eslint.config.js   # ESLint configuration
├── node_modules/      # Dependencies
├── package.json       # Project dependencies and scripts
├── src/               # Source code
│   ├── app/          # Main application pages
│   │   ├── _layout.js
│   │   ├── about.js
│   │   ├── bookings.js
│   │   ├── contact.js
│   │   ├── index.js
│   │   ├── sign-in.js
│   │   └── stays.js
│   │   └── hotel/
│   │       └── [id].js
│   ├── components/   # Reusable components
│   │   ├── HotelGrid.js
│   │   ├── HotelTile.js
│   │   └── SiteLayout.js
│   ├── context/      # React Context providers
│   │   └── AppDataContext.js
│   └── lib/          # Utility functions
│       └── hotels.js
└── README.md         # This file
```

## How to Run

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn package manager
- Expo Go app (for mobile testing)

### Installation Steps

1. **Clone or navigate to the project directory**
   ```bash
   cd hotel-manager
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Run on different platforms**
   - **Web**: `npm run web`
   - **Android**: `npm run android` or `expo start --android`
   - **iOS**: `npm run ios` or `expo start --ios`

### Building for Production

```bash
# For Android
expo build:android

# For iOS
expo build:ios

# For Web
expo export:web dist/
```

## Usage Guide

### Getting Started

1. Launch the development server with `npm start`
2. Scan the QR code with the Expo Go app (mobile) or open in browser (web)
3. Start exploring available hotels

### Navigation

- **Home Screen**: Browse all available hotels with a grid layout
- **Search Bar**: Find specific hotels by name or location
- **Category Filters**: Tap filter chips to narrow down options
- **Budget Slider**: Set maximum price per night
- **Hotel Detail**: Tap any hotel card to view full details

### Booking Process

1. Select a hotel from the list
2. Choose your preferred room type
3. Enter check-in and check-out dates
4. Fill in guest information (first name, last name, email, phone)
5. Review booking summary
6. Confirm booking

## API Endpoints

This application uses mock data for demonstration. Here's how the data flows:

### Data Loading
- **Hotels Endpoint**: Loads 6 mock hotels on initial load with simulated API delay (800ms)
- **Room Types**: Each hotel has multiple room types with varying prices and capacities

### Filtering Logic
```javascript
// Filter by category
categories = ['All', 'Luxury', 'Budget', 'Beach', 'Mountain']

// Search logic
matchesSearch = hotel.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
               hotel.location.toLowerCase().includes(searchQuery.toLowerCase())
```

## Screenshots

The app features:
- Clean, modern UI with hotel cards in a responsive grid layout
- Star rating badges with review counts
- Price badges showing discounts when available rooms are cheaper
- Location icons and amenity tags
- Smooth navigation between screens

## Contributing

Contributions to the Hotel Manager App are welcome! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Code Style Guidelines
- Follow ESLint rules defined in `eslint.config.js`
- Use meaningful variable and function names
- Comment complex business logic
- Keep components small and focused

## License

Copyright © 2024 Hotel Manager App. All rights reserved.

This project is licensed under the [LICENSE](./LICENSE) file in this repository.

---

**Need help?** Check out the [AGENTS.md](./AGENTS.md) file for development guidelines and agent-specific instructions.
