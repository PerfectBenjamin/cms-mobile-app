/**
 * TabNavigator Component
 * Custom tab navigator with smooth slide animations between screens
 */

import React, { useCallback, useMemo } from "react";
import { View, StyleSheet, Platform } from "react-native";
import { TabView, SceneMap } from "react-native-tab-view";
import { scaleWidth, scaleHeight } from "../../utils/responsive";
import { useNavigation } from "../../contexts/NavigationContext";
import { useBottomNavigation } from "../../contexts/BottomNavigationContext";

// Import screen components
import HomeScreen from "../../screens/HomeScreen";
import LoansScreen from "../../screens/LoansScreen";
import SavingsScreen from "../../screens/SavingsScreen";
import ProfileScreen from "../../screens/ProfileScreen";

// Import bottom navigation
import BottomNavigation from "../common/BottomNavigation";

/**
 * TabNavigator component with smooth slide animations
 * @param {Object} props - Component props
 */
const TabNavigator = () => {
  const { activeTab, setActiveTab } = useNavigation();
  const { isVisible } = useBottomNavigation();

  /**
   * Define the routes for the tab navigator
   */
  const routes = useMemo(
    () => [
      { key: "Home", title: "Home" },
      { key: "Loans", title: "Loans" },
      { key: "Savings", title: "Savings" },
      { key: "Profile", title: "Profile" },
    ],
    []
  );

  /**
   * Map tab keys to screen components
   */
  const renderScene = useCallback(({ route }) => {
    switch (route.key) {
      case "Home":
        return <HomeScreen />;
      case "Loans":
        return <LoansScreen />;
      case "Savings":
        return <SavingsScreen />;
      case "Profile":
        return <ProfileScreen />;
      default:
        return <HomeScreen />;
    }
  }, []);

  /**
   * Handle tab change with smooth animation
   * @param {Object} scene - Scene object with route and index
   */
  const handleIndexChange = useCallback(
    (index) => {
      const newTab = routes[index].key;
      if (newTab !== activeTab) {
        setActiveTab(newTab);
      }
    },
    [activeTab, routes, setActiveTab]
  );

  /**
   * Get the current tab index based on active tab
   */
  const currentIndex = useMemo(() => {
    return routes.findIndex((route) => route.key === activeTab);
  }, [activeTab, routes]);

  return (
    <View style={styles.container}>
      <TabView
        navigationState={{
          index: currentIndex,
          routes,
        }}
        renderScene={renderScene}
        onIndexChange={handleIndexChange}
        initialLayout={{ width: scaleWidth(375) }}
        // Animation configuration for smooth sliding
        animationEnabled={true}
        swipeEnabled={true}
        swipeVelocityImpact={0.2}
        // Pager configuration for smooth scrolling
        pagerProps={{
          scrollEnabled: true,
          bounces: false,
          overScrollMode: "never",
          showsHorizontalScrollIndicator: false,
        }}
        // Remove the default tab bar since we have custom bottom navigation
        renderTabBar={() => null}
        // Optimize performance
        lazy={false}
        removeClippedSubviews={false}
        // Gesture handling for smooth swipes
        gestureHandlerProps={{
          activeOffsetX: [-10, 10],
          failOffsetY: [-5, 5],
        }}
        // Smooth transition timing with spring animation
        timingConfig={{
          duration: 300,
        }}
        // Enhanced animation configuration with smooth sliding
        animationConfig={{
          duration: 300,
          easing: Platform.OS === "ios" ? "easeInOut" : "easeInOut",
        }}
        // Custom transition configuration for smooth sliding
        transitionConfig={{
          duration: 300,
          easing: Platform.OS === "ios" ? "easeInOut" : "easeInOut",
        }}
        // Spring animation for natural feel
        springConfig={{
          tension: 100,
          friction: 8,
        }}
      />

      {/* Custom Bottom Navigation - Only show when visible */}
      {isVisible && <BottomNavigation />}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
});

export default TabNavigator;
