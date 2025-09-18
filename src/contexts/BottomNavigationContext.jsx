/**
 * BottomNavigationContext
 * Controls the visibility of the bottom navigation bar
 */

import React, { createContext, useContext, useState, useCallback } from "react";

const BottomNavigationContext = createContext();

/**
 * Custom hook to use the bottom navigation context
 * @returns {Object} Context value with visibility state and control functions
 */
export const useBottomNavigation = () => {
  const context = useContext(BottomNavigationContext);
  if (!context) {
    throw new Error(
      "useBottomNavigation must be used within a BottomNavigationProvider"
    );
  }
  return context;
};

/**
 * BottomNavigationProvider component
 * Provides bottom navigation visibility state to all child components
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Child components
 */
export const BottomNavigationProvider = ({ children }) => {
  const [isVisible, setIsVisible] = useState(true);

  /**
   * Show the bottom navigation
   */
  const showBottomNavigation = useCallback(() => {
    setIsVisible(true);
  }, []);

  /**
   * Hide the bottom navigation
   */
  const hideBottomNavigation = useCallback(() => {
    setIsVisible(false);
  }, []);

  const value = {
    isVisible,
    showBottomNavigation,
    hideBottomNavigation,
  };

  return (
    <BottomNavigationContext.Provider value={value}>
      {children}
    </BottomNavigationContext.Provider>
  );
};

export default BottomNavigationContext;
