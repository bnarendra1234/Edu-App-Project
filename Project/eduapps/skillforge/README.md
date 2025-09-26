# SkillForge - Technical Skills Learning Platform

A comprehensive mobile application for learning technical skills, built with React Native and Expo.

## Features

- **Structured Learning Paths**: Personalized learning experiences based on user preferences and skill level
- **Interactive Courses**: Hands-on coding exercises and real-time feedback
- **Community Features**: Discussion forums and study groups
- **Progress Tracking**: Detailed progress monitoring and achievements system
- **Certifications**: Earn certificates upon course completion
- **Offline Access**: Learn on the go without internet connection
- **GitHub Integration**: Connect with version control and collaborate with others

## Tech Stack

- React Native (Expo)
- Redux Toolkit for state management
- React Navigation for routing
- React Native Paper for UI components
- AsyncStorage for local data persistence

## Getting Started

### Prerequisites

- Node.js (v14 or later)
- npm or yarn
- Expo CLI
- Android Studio (for Android development)
- Xcode (for iOS development, macOS only)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/skillforge.git
   ```

2. Install dependencies:
   ```bash
   cd skillforge
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Run on your preferred platform:
   ```bash
   npm run android
   # or
   npm run ios
   # or
   npm run web
   ```

## Project Structure

```
skillforge/
├── src/
│   ├── navigation/     # Navigation configuration
│   ├── screens/        # Screen components
│   ├── components/     # Reusable components
│   ├── store/         # Redux store and slices
│   ├── services/      # API and external services
│   ├── utils/         # Helper functions
│   └── assets/        # Images and other static files
├── App.js             # Root component
└── package.json       # Project dependencies
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.
