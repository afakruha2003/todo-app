# Todo App

A comprehensive React Native todo application built with Expo, featuring Firebase Firestore integration for cloud-based data storage, tab navigation, and a modern UI with theme support.

## Description

This Expo-based React Native application provides a full-featured todo list management system. Users can create, read, update, and delete todo items, with all data synchronized in real-time using Firebase Firestore. The app includes tab-based navigation, modal screens, and supports both light and dark themes.

## Features

### Core Functionality
- **Create Todos**: Add new todo items with text input
- **Read Todos**: View all todos in a scrollable list
- **Update Todos**: Toggle completion status by tapping on todo text
- **Delete Todos**: Remove todos with a delete button
- **Real-time Sync**: All changes are automatically synced with Firebase Firestore

### User Interface
- **Tab Navigation**: Home and Explore tabs using Expo Router
- **Modal Support**: Modal screen for additional interactions
- **Theme Support**: Automatic light/dark mode based on device settings
- **Haptic Feedback**: Tactile feedback on tab presses
- **Responsive Design**: Optimized for iOS, Android, and Web platforms

### Technical Features
- **Firebase Integration**: Cloud database with Firestore
- **TypeScript**: Full type safety throughout the application
- **Expo Router**: File-based routing system
- **React Navigation**: Advanced navigation with stack and tabs
- **React Native Reanimated**: Smooth animations
- **Expo Vector Icons**: Consistent iconography

## Firebase Setup

### Prerequisites
1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
2. Enable Firestore Database in your project
3. Get your Firebase configuration from Project Settings

### Configuration
The Firebase configuration is stored in `firebaseConfig.js`:

```javascript
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.firebasestorage.app",
  messagingSenderId: "your-sender-id",
  appId: "your-app-id"
};
```

Replace the placeholder values with your actual Firebase project credentials.

### Firestore Security Rules
Ensure your Firestore rules allow read/write operations for your app:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true; // For development - restrict in production
    }
  }
}
```

## Installation

1. Ensure you have Node.js (v18 or later) and npm installed.
2. Install Expo CLI globally:
   ```
   npm install -g @expo/cli
   ```
3. Clone or download this repository.
4. Navigate to the project directory:
   ```
   cd todo-app
   ```
5. Install dependencies:
   ```
   npm install
   ```
6. Configure Firebase (see Firebase Setup section above).
7. Start the development server:
   ```
   npm start
   ```

## Usage

### Running the App
- **Development Server**: `npm start`
- **iOS Simulator**: `npm run ios`
- **Android Emulator**: `npm run android`
- **Web Browser**: `npm run web`

### App Navigation
- **Home Tab**: Main todo list interface
- **Explore Tab**: Information and examples
- **Modal**: Accessible from the Home tab for additional features

### Managing Todos
1. Enter a task in the text input field
2. Press "Add Todo" to create a new item
3. Tap on todo text to mark as complete/incomplete
4. Press "Delete" to remove a todo item

## Project Structure

```
todo-app/
├── app/
│   ├── _layout.tsx          # Root layout with theme provider
│   ├── index.tsx            # Main todo screen (Home tab)
│   ├── modal.tsx            # Modal screen
│   └── (tabs)/
│       ├── _layout.tsx      # Tab navigation layout
│       ├── index.tsx        # Home tab (welcome screen)
│       └── explore.tsx      # Explore tab
├── components/
│   ├── ui/
│   │   ├── collapsible.tsx
│   │   ├── icon-symbol.ios.tsx
│   │   └── icon-symbol.tsx
│   ├── external-link.tsx
│   ├── haptic-tab.tsx
│   ├── hello-wave.tsx
│   ├── parallax-scroll-view.tsx
│   ├── themed-text.tsx
│   └── themed-view.tsx
├── constants/
│   └── theme.ts
├── hooks/
│   ├── use-color-scheme.ts
│   ├── use-color-scheme.web.ts
│   └── use-theme-color.ts
├── assets/
├── firebaseConfig.js        # Firebase configuration
├── app.json                 # Expo app configuration
├── package.json             # Dependencies and scripts
└── tsconfig.json            # TypeScript configuration
```

## Key Files Explanation

### Core App Files
- **`app/index.tsx`**: Contains the main todo functionality with CRUD operations
- **`firebaseConfig.js`**: Firebase initialization and Firestore setup
- **`app/_layout.tsx`**: Root layout with navigation theme provider

### Navigation
- **`app/(tabs)/_layout.tsx`**: Tab navigator configuration
- **`app/(tabs)/index.tsx`**: Welcome screen with parallax scroll
- **`app/(tabs)/explore.tsx`**: Information screen with collapsible sections

### Components
- **`components/themed-text.tsx` & `themed-view.tsx`**: Theme-aware UI components
- **`components/haptic-tab.tsx`**: Tab button with haptic feedback
- **`components/parallax-scroll-view.tsx`**: Custom scroll view with parallax effect

## Technologies Used

### Frontend Framework
- **React Native 0.81.5**: Mobile app framework
- **React 19.1.0**: UI library
- **Expo ~54.0.33**: Development platform

### Navigation & Routing
- **Expo Router ~6.0.23**: File-based routing
- **React Navigation v7**: Navigation library
- **React Native Screens**: Native screen management

### Database & Backend
- **Firebase 12.11.0**: Backend-as-a-Service
- **Firestore**: NoSQL cloud database

### UI & Styling
- **Expo Vector Icons**: Icon library
- **React Native Reanimated**: Animation library
- **React Native Gesture Handler**: Touch handling

### Development Tools
- **TypeScript ~5.9.2**: Type safety
- **ESLint**: Code linting
- **Expo CLI**: Development commands

## API Reference

### Firebase Firestore Operations

#### Collection Reference
```typescript
const todoRef = collection(db, "todos");
```

#### Todo Type
```typescript
type Todo = {
  id: string;
  text: string;
  completed: boolean;
};
```

#### CRUD Operations
- **Create**: `addDoc(todoRef, { text, completed: false })`
- **Read**: `getDocs(todoRef)`
- **Update**: `updateDoc(doc(db, "todos", id), { completed: !completed })`
- **Delete**: `deleteDoc(doc(db, "todos", id))`

## Development

### Scripts
- `npm start`: Start Expo development server
- `npm run reset-project`: Reset to clean app directory
- `npm run lint`: Run ESLint
- `npm run ios`: Start iOS simulator
- `npm run android`: Start Android emulator
- `npm run web`: Start web development

### Code Style
- Uses ESLint with Expo configuration
- TypeScript for type safety
- Follows React Native and Expo best practices

## Deployment

### Building for Production
1. Configure app.json for production
2. Build with EAS Build:
   ```
   npx eas build --platform ios
   npx eas build --platform android
   ```
3. Submit to app stores using EAS Submit

### Environment Variables
For production, consider using environment variables for Firebase config:
- Create `.env` file
- Use `expo-constants` to access environment variables

## Troubleshooting

### Common Issues

1. **Firebase Connection Issues**
   - Verify Firebase config in `firebaseConfig.js`
   - Check Firestore security rules
   - Ensure internet connection

2. **Navigation Problems**
   - Clear Expo cache: `expo r -c`
   - Restart Metro bundler

3. **TypeScript Errors**
   - Run `npm run lint` to check for issues
   - Ensure all dependencies are installed

### Debug Mode
- Press `Cmd + D` (iOS) or `Cmd + M` (Android) to open debug menu
- Use `console.log` for debugging
- Check Metro bundler console for errors

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Make your changes
4. Run linting: `npm run lint`
5. Test thoroughly on multiple platforms
6. Commit changes: `git commit -m 'Add new feature'`
7. Push to branch: `git push origin feature/new-feature`
8. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Built with [Expo](https://expo.dev/)
- Firebase for backend services
- React Navigation for routing
- Inspired by modern todo app patterns