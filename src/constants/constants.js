/**
 * Application constants and configuration
 * This file contains all static values, colors, dimensions, and configuration used throughout the app
 */

import { Dimensions } from "react-native";
// Screen dimensions
export const SCREEN_DIMENSIONS = Dimensions.get("window");
export const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = SCREEN_DIMENSIONS;

// Base dimensions for responsive scaling (iPhone 12 as reference)
export const BASE_WIDTH = 393;
export const BASE_HEIGHT = 852;

// Responsive scaling functions
export const scaleWidth = (size) => (SCREEN_WIDTH / BASE_WIDTH) * size;
export const scaleHeight = (size) => (SCREEN_HEIGHT / BASE_HEIGHT) * size;
export const scaleFont = (size) => (SCREEN_WIDTH / BASE_WIDTH) * size;
export const scaleRadius = (size) => (SCREEN_WIDTH / BASE_WIDTH) * size;

// Color palette
export const COLORS = {
  // Primary colors
  primary: "#031A6E",
  primaryLight: "#4A90E2",

  // Background colors
  background: "#f5f5f5",
  backgroundWhite: "#ffffff",
  backgroundLight: "#EEF0F2",
  cardBackground: "#ffffff",
  darkCardBackground: "#121212",

  // Text colors
  textPrimary: "#1C1C1C",
  textSecondary: "#AFAFAF",
  textWhite: "#ffffff",
  textDark: "#222222",
  textMuted: "#9DB2CE",

  // Status colors
  success: "#34AA44",
  error: "#E6492D",
  warning: "#FFA500",

  // Border and divider colors
  border: "#E0E0E0",
  divider: "#EFEFEF",

  // Icon colors
  iconPrimary: "#1C1C1C",
  iconSecondary: "#9DB2CE",
  iconAccent: "#031A6E",

  // Shadow colors
  shadow: "rgba(0, 0, 0, 0.25)",
  shadowLight: "rgba(0, 0, 0, 0.1)",

  // Transparent colors
  whiteTransparent: "rgba(255, 255, 255, 0.2)",
  blackTransparent: "rgba(0, 0, 0, 0.1)",
};

// Typography
export const TYPOGRAPHY = {
  // Font sizes
  fontSize: {
    xs: 10,
    sm: 12,
    base: 14,
    lg: 16,
    xl: 18,
    "2xl": 20,
    "3xl": 24,
    "4xl": 27,
  },

  // Font weights
  fontWeight: {
    normal: "400",
    medium: "500",
    semibold: "600",
    bold: "700",
  },

  // Line heights
  lineHeight: {
    tight: 16,
    normal: 20,
    relaxed: 24,
    loose: 32,
  },
};

// Spacing
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  "2xl": 24,
  "3xl": 32,
  "4xl": 40,
};

// Border radius
export const BORDER_RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 9999,
};

// Shadow styles
export const SHADOWS = {
  sm: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.25,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 4,
  },
  lg: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 8,
  },
};

// Navigation configuration
export const NAVIGATION_TABS = [
  { key: "Home", icon: "home", label: "Home" },
  { key: "Loans", icon: "briefcase-outline", label: "Loans" },
  { key: "Savings", icon: "savings", label: "Savings" },
  { key: "Profile", icon: "person-outline", label: "Profile" },
];

// Action buttons configuration
export const ACTION_BUTTONS = [
  { id: "deposit", label: "Deposit", icon: "arrow-up" },
  { id: "withdraw", label: "Withdraw", icon: "arrow-down" },
  { id: "contributions", label: "Contributions", icon: "savings" },
  { id: "request", label: "Request", icon: "card-outline" },
  { id: "options", label: "Options", icon: "ellipsis-horizontal" },
];

// Animation configuration
export const ANIMATION = {
  duration: {
    fast: 200,
    normal: 300,
    slow: 500,
  },
  easing: {
    easeIn: "ease-in",
    easeOut: "ease-out",
    easeInOut: "ease-in-out",
  },
};

// Status bar configuration
export const STATUS_BAR = {
  style: "dark-content",
  backgroundColor: "transparent",
  translucent: false,
};
