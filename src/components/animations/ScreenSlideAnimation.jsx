/**
 * ScreenSlideAnimation Component
 * Provides smooth slide transitions for different screen types
 */

import React, { useEffect, useRef } from "react";
import { Animated, Dimensions, Easing } from "react-native";

const { width: screenWidth } = Dimensions.get("window");

const ScreenSlideAnimation = ({
  children,
  type = "tab", // 'tab', 'modal', 'push'
  direction = "right", // 'left' or 'right'
  duration = 300,
  isVisible = true,
  style = {},
}) => {
  // Initialize with the starting position (off-screen to the right)
  const slideValue = useRef(new Animated.Value(screenWidth)).current;
  const opacityValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (isVisible) {
      // Slide in animation - start from right and move to center (right to left)
      Animated.parallel([
        Animated.timing(slideValue, {
          toValue: 0,
          duration: duration,
          useNativeDriver: true,
          easing: Easing.out(Easing.cubic),
        }),
        Animated.timing(opacityValue, {
          toValue: 1,
          duration: duration,
          useNativeDriver: true,
          easing: Easing.out(Easing.cubic),
        }),
      ]).start();
    } else {
      // Slide out animation - move from center to right (left to right)
      Animated.parallel([
        Animated.timing(slideValue, {
          toValue: screenWidth,
          duration: duration,
          useNativeDriver: true,
          easing: Easing.in(Easing.cubic),
        }),
        Animated.timing(opacityValue, {
          toValue: 0,
          duration: duration,
          useNativeDriver: true,
          easing: Easing.in(Easing.cubic),
        }),
      ]).start();
    }
  }, [isVisible, duration, slideValue, opacityValue]);

  return (
    <Animated.View
      style={[
        {
          flex: 1,
          transform: [
            {
              translateX: slideValue,
            },
          ],
          opacity: opacityValue,
        },
        style,
      ]}
    >
      {children}
    </Animated.View>
  );
};

export default ScreenSlideAnimation;
