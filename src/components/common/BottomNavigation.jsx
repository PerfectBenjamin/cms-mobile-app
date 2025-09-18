/**
 * BottomNavigation Component
 * Custom bottom navigation bar with animated tab selection
 */

import React, { useCallback, useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
  Animated,
} from "react-native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import * as Haptics from "expo-haptics";
import {
  scaleWidth,
  scaleHeight,
  scaleFont,
  scaleRadius,
} from "../../utils/responsive";
import { useNavigation } from "../../contexts/NavigationContext";

/**
 * BottomNavigation component for main app navigation
 * @param {Object} props - Component props (activeTab and onTabPress are now optional as they come from context)
 */
const BottomNavigation = ({
  activeTab: propActiveTab,
  onTabPress: propOnTabPress,
}) => {
  const router = useRouter();
  const { activeTab: contextActiveTab, handleTabPress } = useNavigation();

  // Use prop values if provided, otherwise use context values
  const activeTab = propActiveTab || contextActiveTab;
  const onTabPress = propOnTabPress || handleTabPress;

  /**
   * Navigation items configuration
   */
  const navItems = [
    { key: "Home", icon: "home", label: "Home", iconFamily: "Ionicons" },
    {
      key: "Loans",
      icon: "briefcase-outline",
      label: "Loans",
      iconFamily: "Ionicons",
    },
    {
      key: "Savings",
      icon: "savings",
      label: "Savings",
      iconFamily: "MaterialIcons",
    },
    {
      key: "Profile",
      icon: "person-outline",
      label: "Profile",
      iconFamily: "Ionicons",
    },
  ];

  // Animation values for smooth transitions
  const animatedValues = useRef({}).current;

  // Initialize animated values for each tab
  const initializeAnimatedValues = useCallback(() => {
    navItems.forEach((item) => {
      if (!animatedValues[item.key]) {
        animatedValues[item.key] = {
          scale: new Animated.Value(1),
          opacity: new Animated.Value(0.9),
          backgroundOpacity: new Animated.Value(0),
          textOpacity: new Animated.Value(0),
          textTranslateX: new Animated.Value(10),
        };
      }
    });
  }, [navItems]);

  // Initialize animated values on mount
  useEffect(() => {
    initializeAnimatedValues();
  }, [initializeAnimatedValues]);

  // Set initial values for active tab
  useEffect(() => {
    navItems.forEach((item) => {
      const animValue = animatedValues[item.key];
      if (animValue) {
        const isActive = item.key === activeTab;
        animValue.scale.setValue(isActive ? 1.1 : 1);
        animValue.opacity.setValue(isActive ? 1 : 0.9);
        animValue.backgroundOpacity.setValue(isActive ? 1 : 0);
        animValue.textOpacity.setValue(isActive ? 1 : 0);
        animValue.textTranslateX.setValue(isActive ? 0 : 10);
      }
    });
  }, [activeTab, animatedValues, navItems]);

  // Animate tab changes
  useEffect(() => {
    navItems.forEach((item) => {
      const isActive = item.key === activeTab;
      const animValue = animatedValues[item.key];

      if (animValue) {
        Animated.parallel([
          Animated.timing(animValue.scale, {
            toValue: isActive ? 1.1 : 1,
            duration: 200,
            useNativeDriver: true,
          }),
          Animated.timing(animValue.opacity, {
            toValue: isActive ? 1 : 0.9,
            duration: 200,
            useNativeDriver: true,
          }),
          Animated.timing(animValue.backgroundOpacity, {
            toValue: isActive ? 1 : 0,
            duration: 200,
            useNativeDriver: false,
          }),
          Animated.timing(animValue.textOpacity, {
            toValue: isActive ? 1 : 0,
            duration: 200,
            useNativeDriver: true,
          }),
          Animated.timing(animValue.textTranslateX, {
            toValue: isActive ? 0 : 10,
            duration: 200,
            useNativeDriver: true,
          }),
        ]).start();
      }
    });
  }, [activeTab, animatedValues, navItems]);

  /**
   * Handle tab press with immediate visual feedback and haptic feedback
   * @param {string} tabKey - Key of the pressed tab
   */
  const handleTabPressInternal = useCallback(
    (tabKey) => {
      // Prevent multiple rapid taps
      if (activeTab === tabKey) return;

      // Add haptic feedback for smooth interaction
      if (Platform.OS === "ios") {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }

      if (onTabPress) {
        onTabPress(tabKey, router);
      }
    },
    [onTabPress, router, activeTab]
  );

  /**
   * Render navigation icon with animation
   * @param {Object} item - Navigation item configuration
   * @param {boolean} isActive - Whether the tab is active
   * @returns {JSX.Element} Rendered animated icon
   */
  const renderIcon = (item, isActive) => {
    const animValue = animatedValues[item.key];
    const IconComponent =
      item.iconFamily === "MaterialIcons" ? MaterialIcons : Ionicons;

    return (
      <Animated.View
        style={{
          transform: [{ scale: animValue?.scale || 1 }],
          opacity: animValue?.opacity || (isActive ? 1 : 0.9),
        }}
      >
        <IconComponent
          name={item.icon}
          size={scaleFont(20)}
          color={isActive ? "white" : "#333333"}
        />
      </Animated.View>
    );
  };

  return (
    <View style={styles.customBottomNav}>
      {/* Custom Border Background */}
      <View style={styles.navBorderContainer}>
        <View style={styles.navBorder} />
      </View>

      {/* Navigation Items */}
      <View style={styles.navItemsContainer}>
        {navItems.map((item) => {
          const isActive = activeTab === item.key;

          return (
            <TouchableOpacity
              key={item.key}
              style={styles.navItemTouchable}
              onPress={() => handleTabPressInternal(item.key)}
              activeOpacity={0.7}
              delayPressIn={0}
              delayPressOut={0}
            >
              <View
                style={[
                  styles.navItemContent,
                  {
                    backgroundColor: isActive ? "#031A6E" : "transparent",
                    borderRadius: isActive ? scaleRadius(20) : 0,
                  },
                ]}
              >
                {/* Simple icon rendering */}
                {item.iconFamily === "MaterialIcons" ? (
                  <MaterialIcons
                    name={item.icon}
                    size={scaleFont(20)}
                    color={isActive ? "white" : "#6B7280"}
                  />
                ) : (
                  <Ionicons
                    name={item.icon}
                    size={scaleFont(20)}
                    color={isActive ? "white" : "#6B7280"}
                  />
                )}

                {/* Simple text rendering */}
                {isActive && <Text style={styles.navLabel}>{item.label}</Text>}
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  // Custom Bottom Navigation Styles
  customBottomNav: {
    position: "absolute",
    bottom: Platform.OS === "ios" ? scaleHeight(34) : scaleHeight(16),
    left: scaleWidth(16),
    right: scaleWidth(16),
    height: scaleHeight(80),
    alignItems: "center",
    justifyContent: "center",
  },
  navBorderContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: "center",
    justifyContent: "center",
  },
  navBorder: {
    width: "100%",
    height: "100%",
    borderRadius: scaleRadius(200),
    borderWidth: 1,
    borderColor: "#E0E0E0",
    backgroundColor: "white",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },
  navItemsContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    width: "100%",
    height: "100%",
    paddingHorizontal: scaleWidth(20),
  },
  navItemTouchable: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    height: "100%",
  },
  navItemContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: scaleHeight(12),
    paddingHorizontal: scaleWidth(16),
    borderRadius: scaleRadius(20),
    minWidth: scaleWidth(60),
    minHeight: scaleHeight(44),
    overflow: "hidden",
  },
  navLabel: {
    fontSize: scaleFont(10),
    fontWeight: "600",
    marginLeft: scaleWidth(6),
    textAlign: "center",
    color: "white",
  },
});

export default BottomNavigation;
