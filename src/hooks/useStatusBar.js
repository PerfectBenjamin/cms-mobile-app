import { useEffect, useRef } from "react";
import { Platform, StatusBar as RNStatusBar } from "react-native";

/**
 * Custom hook to force status bar to always show dark content
 * This hook aggressively maintains the status bar style regardless of system theme changes
 */
export const useStatusBar = () => {
  const intervalRef = useRef(null);

  useEffect(() => {
    if (Platform.OS !== "ios") return;

    // Set initial status bar style
    RNStatusBar.setBarStyle("dark-content", false);
    RNStatusBar.setBackgroundColor("transparent", false);

    // Create a more frequent check to override system changes
    intervalRef.current = setInterval(() => {
      RNStatusBar.setBarStyle("dark-content", false);
    }, 50); // Check every 50ms

    // Cleanup interval on unmount
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  // Force status bar style on focus/blur events
  useEffect(() => {
    const handleAppStateChange = () => {
      if (Platform.OS === "ios") {
        RNStatusBar.setBarStyle("dark-content", false);
      }
    };

    const { AppState } = require("react-native");
    const subscription = AppState.addEventListener(
      "change",
      handleAppStateChange
    );

    return () => subscription?.remove();
  }, []);
};
