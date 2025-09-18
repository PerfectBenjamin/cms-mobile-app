/**
 * NavigationContext
 * Provides global state management for navigation and active tab tracking
 * Updated for TabNavigator with smooth slide animations
 */

import React, { createContext, useContext, useState, useEffect } from "react";
import { usePathname } from "expo-router";

const NavigationContext = createContext();

/**
 * Custom hook to use the navigation context
 * @returns {Object} Context value with activeTab state and navigation functions
 */
export const useNavigation = () => {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error("useNavigation must be used within a NavigationProvider");
  }
  return context;
};

/**
 * NavigationProvider component
 * Provides navigation state to all child components
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Child components
 */
export const NavigationProvider = ({ children }) => {
  const [activeTab, setActiveTab] = useState("Home");
  const pathname = usePathname();

  /**
   * Map route paths to tab keys
   */
  const getTabFromPath = (path) => {
    switch (path) {
      case "/":
      case "/home":
        return "Home";
      case "/loans":
        return "Loans";
      case "/savings":
        return "Savings";
      case "/profile":
        return "Profile";
      default:
        return "Home";
    }
  };

  /**
   * Update active tab based on current route
   */
  useEffect(() => {
    const tab = getTabFromPath(pathname);
    setActiveTab(tab);
  }, [pathname]);

  /**
   * Handle tab press and navigation
   * @param {string} tabKey - Key of the tab to navigate to
   * @param {function} router - Router instance for navigation (optional, for compatibility)
   */
  const handleTabPress = (tabKey, router) => {
    // Immediately update active tab for instant visual feedback
    setActiveTab(tabKey);

    // Note: With TabNavigator, we don't need router navigation
    // The TabNavigator handles the screen switching automatically
    // The router parameter is kept for compatibility with existing code
  };

  const value = {
    activeTab,
    setActiveTab,
    handleTabPress,
  };

  return (
    <NavigationContext.Provider value={value}>
      {children}
    </NavigationContext.Provider>
  );
};

export default NavigationContext;
