/**
 * Responsive utility functions
 * This file contains helper functions for responsive design and scaling
 */

import {
  SCREEN_WIDTH,
  SCREEN_HEIGHT,
  BASE_WIDTH,
  BASE_HEIGHT,
} from "../constants/constants";

/**
 * Scale width based on screen width
 * @param size - The size to scale
 * @returns Scaled width value
 */
export const scaleWidth = (size) => {
  return (SCREEN_WIDTH / BASE_WIDTH) * size;
};

/**
 * Scale height based on screen height
 * @param size - The size to scale
 * @returns Scaled height value
 */
export const scaleHeight = (size) => {
  return (SCREEN_HEIGHT / BASE_HEIGHT) * size;
};

/**
 * Scale font size based on screen width
 * @param size - The font size to scale
 * @returns Scaled font size
 */
export const scaleFont = (size) => {
  return (SCREEN_WIDTH / BASE_WIDTH) * size;
};

/**
 * Scale border radius based on screen width
 * @param size - The radius to scale
 * @returns Scaled radius value
 */
export const scaleRadius = (size) => {
  return (SCREEN_WIDTH / BASE_WIDTH) * size;
};

/**
 * Get responsive padding based on screen size
 * @param basePadding - Base padding value
 * @returns Responsive padding object
 */
export const getResponsivePadding = (basePadding) => ({
  paddingHorizontal: scaleWidth(basePadding),
  paddingVertical: scaleHeight(basePadding),
});

/**
 * Get responsive margin based on screen size
 * @param baseMargin - Base margin value
 * @returns Responsive margin object
 */
export const getResponsiveMargin = (baseMargin) => ({
  marginHorizontal: scaleWidth(baseMargin),
  marginVertical: scaleHeight(baseMargin),
});

/**
 * Check if device is tablet based on screen width
 * @returns True if device is tablet
 */
export const isTablet = () => {
  return SCREEN_WIDTH >= 768;
};

/**
 * Check if device is small screen
 * @returns True if device has small screen
 */
export const isSmallScreen = () => {
  return SCREEN_WIDTH < 375;
};

/**
 * Get responsive font size based on screen size
 * @param baseSize - Base font size
 * @param minSize - Minimum font size
 * @param maxSize - Maximum font size
 * @returns Responsive font size
 */
export const getResponsiveFontSize = (
  baseSize,
  minSize = baseSize * 0.8,
  maxSize = baseSize * 1.2
) => {
  const scaledSize = scaleFont(baseSize);
  return Math.max(minSize, Math.min(maxSize, scaledSize));
};
