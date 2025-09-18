# CMS Mobile App

A React Native mobile application for Cooperative Management System built with Expo.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm start

# Run on Android
npm run android

# Run on iOS (macOS only)
npm run ios
```

## 📱 Features

- **Dashboard**: User balance, loan progress, and transactions
- **Balance Card**: Account balance with visibility toggle
- **Loan Progress**: Circular progress indicator
- **Action Buttons**: Quick access to main features
- **Transaction History**: Recent transactions display
- **Bottom Navigation**: Custom animated navigation

## 🏗️ Project Structure

```
cms/
├── app/                    # Expo Router screens
├── src/
│   ├── components/         # UI components
│   │   ├── cards/         # Card components
│   │   ├── navigation/    # Navigation components
│   │   └── ui/           # UI components
│   ├── constants/         # App constants
│   └── utils/            # Utility functions
└── package.json
```

## 🎨 Design

- **Primary Color**: #031A6E (Dark Blue)
- **Background**: #f5f5f5 (Light Gray)
- **Responsive**: Scales with screen size
- **Modern UI**: Clean, card-based design

## 📦 Tech Stack

- **React Native** 0.79.6
- **Expo** ~53.0.22
- **Expo Router** ~5.1.5
- **React Native SVG** ^15.13.0

## 🛠️ Development

- **Linting**: ESLint with Expo config
- **Code Style**: Consistent naming conventions
- **Components**: Modular, reusable design
- **Performance**: Optimized with React hooks
