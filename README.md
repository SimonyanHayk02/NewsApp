# 📰 NewsApp - React Native News Application

A modern, feature-rich mobile news application built with React Native CLI, featuring real-time news updates, search functionality, category filtering, and a beautiful user interface.

![React Native](https://img.shields.io/badge/React%20Native-0.81.0-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.2-blue)
![Styled Components](https://img.shields.io/badge/Styled%20Components-6.1.19-pink)
![NewsAPI](https://img.shields.io/badge/NewsAPI-v2-green)

## ✨ Features

### 🏠 **Main Screen (News Feed)**

- **Dynamic Loading** - Pagination with 10 news items per page
- **News Cards** - Beautiful cards displaying headline, source, date, and image
- **Image Support** - Article images with fallback for missing images
- **Keyword Search** - Search news by keywords with instant results
- **Category Filtering** - Filter by categories: General, Technology, Sports, Business, Entertainment, Health, Science
- **Pull-to-Refresh** - Swipe down to refresh news
- **Infinite Scroll** - Load more articles as you scroll
- **Auto-scroll to Top** - Automatically scroll to top after search/filter operations

### 📖 **Detail Screen**

- **Full Article View** - Complete headline, image, and content
- **Rich Content** - Full news text, author, source, and publication date
- **Image Display** - High-quality article images with fallback
- **Navigation** - Back button to return to news feed
- **Browser Integration** - "Open in Browser" button for full article reading

### 🎨 **User Experience**

- **Loading States** - Skeleton loading, spinners, and progress indicators
- **Error Handling** - Comprehensive error messages with retry options
- **Empty States** - Contextual messages for no results
- **Responsive Design** - Optimized for both iOS and Android
- **Smooth Animations** - Fluid transitions and interactions

## 🛠️ Tech Stack

### **Core Technologies**

- **React Native CLI** - Native mobile app development (not Expo)
- **TypeScript** - Type-safe JavaScript development
- **React 19** - Latest React with concurrent features

### **UI & Styling**

- **Styled Components** - Component-based styling with CSS-in-JS
- **React Native Vector Icons** - Beautiful icon library
- **React Native SVG** - Scalable vector graphics support

### **Navigation & State Management**

- **React Navigation 7** - Modern navigation library
- **Native Stack Navigator** - Native navigation performance
- **React Hooks** - Built-in state management

### **API & Data Fetching**

- **Axios** - HTTP client for API requests
- **NewsAPI** - Real-time news data from worldwide sources
- **React Native Dotenv** - Environment variable management

### **Performance & Optimization**

- **React.memo** - Component memoization
- **useCallback** - Function memoization
- **useMemo** - Value memoization
- **FlatList Optimization** - Efficient list rendering
- **Lazy Loading** - On-demand content loading

### **Development Tools**

- **ESLint** - Code quality and consistency
- **Prettier** - Code formatting
- **Jest** - Testing framework
- **Metro** - JavaScript bundler
- **Babel** - JavaScript compiler

## 🏗️ Project Architecture

```
src/
├── api/                    # API layer
│   ├── apiClient.ts       # Axios configuration
│   └── newsApi.ts         # NewsAPI integration
├── components/             # Reusable components
│   └── common/            # Common UI components
│       └── SkeletonArticle/ # Loading skeleton component
├── config/                 # Configuration files
│   └── api.ts             # API configuration
├── constants/              # App constants
│   ├── newsCategories.ts  # News categories
│   └── newsCountries.ts   # Supported countries
├── hooks/                  # Custom React hooks
│   └── useNews.ts         # News data management
├── navigation/             # Navigation configuration
│   └── index.tsx          # Stack navigator setup
├── screens/                # App screens
│   ├── Intro/             # Welcome screen
│   ├── Home/              # News feed screen
│   └── Details/           # Article detail screen
├── types/                  # TypeScript type definitions
│   ├── navigationTypes.ts # Navigation types
│   ├── newsTypes.ts       # News data types
│   └── env.d.ts           # Environment variable types
└── assets/                 # Static assets
```

## 🚀 Getting Started

### **Prerequisites**

- **Node.js** >= 18
- **React Native CLI** (globally installed)
- **Android Studio** (for Android development)
- **Xcode** (for iOS development - macOS only)
- **NewsAPI Key** from [https://newsapi.org/](https://newsapi.org/)

### **1. Clone the Repository**

```bash
git clone <your-repo-url>
cd NewsApp
```

### **2. Install Dependencies**

```bash
npm install
# or
yarn install
```

### **3. Environment Setup**

Create your environment configuration:

```bash
# Copy the example file
cp .env.example .env

# Edit .env with your API key
NEWS_API_KEY=your_actual_api_key_here
NEWS_API_BASE_URL=https://newsapi.org
NEWS_DEFAULT_COUNTRY=us
NEWS_DEFAULT_PAGE_SIZE=10
NEWS_DEFAULT_LANGUAGE=en
```

> **⚠️ Important**: Never commit your `.env` file. It's already in `.gitignore`.

> **🧪 Testing**: For development and testing purposes, you can use this test API key: `014f6e9aa798410fbc1933908d7ba265`
>
> **Note**: The test key has limited usage and should only be used for development/testing. For production, get your own API key from [https://newsapi.org/](https://newsapi.org/)

### **4. iOS Setup (macOS only)**

```bash
# Install CocoaPods dependencies
cd ios
bundle install
bundle exec pod install
cd ..
```

### **5. Start Development Server**

```bash
# Start Metro bundler
npm start
# or
yarn start
```

### **6. Run the App**

#### **Android**

```bash
npm run android
# or
yarn android
```

#### **iOS**

```bash
npm run ios
# or
yarn ios
```

## 📱 App Structure

### **Screens**

1. **IntroScreen** - Welcome screen with animated icon
2. **HomeScreen** - Main news feed with search and filters
3. **DetailsScreen** - Full article view with navigation

### **Navigation Flow**

```
IntroScreen → HomeScreen → DetailsScreen
     ↓            ↓            ↓
  Welcome    News Feed    Article View
```

### **Data Flow**

```
NewsAPI → useNews Hook → Components → UI
   ↓           ↓           ↓        ↓
External   State Mgmt   Business   Display
  Data      & Logic      Logic     Layer
```

## 🔧 Configuration

### **API Configuration**

- **Base URL**: `https://newsapi.org`
- **Endpoints**: `/v2/top-headlines`, `/v2/everything`
- **Rate Limits**: 1000 requests per day (free tier)
- **Supported Countries**: US, UK, CA, AU, DE, FR, and more

### **Performance Settings**

- **Page Size**: 10 articles per page
- **Cache Strategy**: In-memory caching
- **Image Optimization**: Lazy loading with fallbacks
- **List Optimization**: Virtualized scrolling

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm test -- --coverage

# Run tests in watch mode
npm test -- --watch
```

## 📦 Build & Deployment

### **Android**

```bash
# Build APK
cd android
./gradlew assembleRelease
```

### **iOS**

```bash
# Build via Xcode
cd ios
open NewsApp.xcworkspace
```

## 🚨 Troubleshooting

### **Common Issues**

1. **Metro Bundler Issues**

   ```bash
   npm start -- --reset-cache
   ```

2. **iOS Build Issues**

   ```bash
   cd ios
   bundle exec pod install
   cd ..
   npm run ios
   ```

3. **Android Build Issues**

   ```bash
   cd android
   ./gradlew clean
   cd ..
   npm run android
   ```

4. **Environment Variables Not Loading**
   - Ensure `.env` file exists in root directory
   - Check Babel configuration includes `react-native-dotenv`
   - Restart Metro bundler after changes

### **Performance Issues**

- Check if memoization is working correctly
- Verify FlatList optimization settings
- Monitor memory usage in development

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **NewsAPI** for providing comprehensive news data
- **React Native Community** for excellent tooling
- **Styled Components** for beautiful styling solutions
- **React Navigation** for seamless navigation experience

## 📞 Support

If you encounter any issues or have questions:

1. Check the [Troubleshooting](#-troubleshooting) section
2. Search existing [Issues](../../issues)
3. Create a new [Issue](../../issues/new) with detailed information

---

**Made with ❤️ using React Native**

_Built for modern mobile news consumption with performance and user experience in mind._
