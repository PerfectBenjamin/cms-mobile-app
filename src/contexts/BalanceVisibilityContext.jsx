/**
 * BalanceVisibilityContext
 * Provides global state management for balance visibility across all screens
 */

import React, { createContext, useContext, useState } from "react";

const BalanceVisibilityContext = createContext();

/**
 * Custom hook to use the balance visibility context
 * @returns {Object} Context value with isVisible state and toggle function
 */
export const useBalanceVisibility = () => {
  const context = useContext(BalanceVisibilityContext);
  if (!context) {
    throw new Error(
      "useBalanceVisibility must be used within a BalanceVisibilityProvider"
    );
  }
  return context;
};

/**
 * BalanceVisibilityProvider component
 * Provides balance visibility state to all child components
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Child components
 */
export const BalanceVisibilityProvider = ({ children }) => {
  const [isBalanceVisible, setIsBalanceVisible] = useState(true);

  /**
   * Toggle balance visibility
   */
  const toggleBalanceVisibility = () => {
    setIsBalanceVisible((prev) => !prev);
  };

  const value = {
    isBalanceVisible,
    toggleBalanceVisibility,
  };

  return (
    <BalanceVisibilityContext.Provider value={value}>
      {children}
    </BalanceVisibilityContext.Provider>
  );
};

export default BalanceVisibilityContext;
