/**
 * Create Goal Success Screen - Confirmation of Savings Goal Creation
 * This screen shows confirmation after successfully creating a savings goal
 */

import React, { useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar as RNStatusBar,
  ScrollView,
  Platform,
  BackHandler,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { useFocusEffect } from "expo-router";

// Import utilities
import {
  scaleWidth,
  scaleHeight,
  scaleFont,
  scaleRadius,
} from "../utils/responsive";

/**
 * CreateGoalSuccessScreen component
 * Displays the success confirmation screen after creating a savings goal
 * @param {Object} props - Component props
 * @param {string} props.goalAmount - The amount of the created goal
 * @param {function} [props.onDone] - Callback when done button is pressed
 * @param {function} [props.onBack] - Callback when back button is pressed
 */
export default function CreateGoalSuccessScreen({
  goalAmount = "₦0.00",
  onDone,
  onBack,
}) {
  // Handle system back button
  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        if (onBack) {
          onBack();
          return true; // Prevent default back behavior
        }
        return false; // Allow default back behavior if no onBack handler
      };

      const subscription = BackHandler.addEventListener(
        "hardwareBackPress",
        onBackPress
      );

      return () => subscription?.remove();
    }, [onBack])
  );

  /**
   * Handle back button press
   */
  const handleBackPress = useCallback(() => {
    if (onBack) {
      onBack();
    }
  }, [onBack]);

  /**
   * Handle done button press
   */
  const handleDonePress = useCallback(() => {
    if (onDone) {
      onDone();
    }
  }, [onDone]);

  return (
    <SafeAreaView style={styles.container}>
      {/* Status bar configuration */}
      <RNStatusBar barStyle="dark-content" backgroundColor="transparent" />
      <StatusBar
        style="dark"
        backgroundColor="transparent"
        translucent={false}
      />

      {/* Main scrollable content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Navigation Header */}
        <View style={styles.navigationHeader}>
          <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
            <Ionicons name="chevron-back" size={20} color="#1C1B1F" />
          </TouchableOpacity>
        </View>

        {/* Main Content */}
        <View style={styles.mainContent}>
          {/* Piggy Bank Icon Container */}
          <View style={styles.iconContainer}>
            <View style={styles.piggyBankIconBackground}>
              <MaterialIcons name="savings" size={60} color="white" />
            </View>
          </View>

          {/* Success Message and Amount */}
          <View style={styles.textContainer}>
            <Text style={styles.successText}>Savings Goal</Text>
            <Text style={styles.amountText}>{goalAmount}</Text>
          </View>
        </View>
      </ScrollView>

      {/* Done Button */}
      <View style={styles.bottomButtonContainer}>
        <TouchableOpacity style={styles.doneButton} onPress={handleDonePress}>
          <Text style={styles.doneButtonText}>Done</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "rgba(255, 255, 255, 1)",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: scaleHeight(100), // Space for bottom button and navigation
    paddingTop: Platform.OS === "ios" ? scaleHeight(10) : scaleHeight(5),
  },
  navigationHeader: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: scaleWidth(16),
    paddingVertical: scaleHeight(16),
    position: "relative",
  },
  backButton: {
    width: scaleWidth(22),
    height: scaleWidth(22),
    justifyContent: "center",
    alignItems: "center",
  },
  mainContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: scaleWidth(16),
    minHeight: scaleHeight(400), // Ensure enough space for centering
  },
  iconContainer: {
    alignItems: "center",
    gap: scaleHeight(16),
    marginBottom: scaleHeight(16),
  },
  piggyBankIconBackground: {
    backgroundColor: "#34AA44", // Green color matching the design
    width: scaleWidth(136),
    height: scaleWidth(136),
    borderRadius: scaleWidth(68),
    justifyContent: "center",
    alignItems: "center",
    padding: scaleWidth(38),
  },
  textContainer: {
    alignItems: "center",
    gap: scaleHeight(16),
    width: "100%",
  },
  successText: {
    color: "rgba(91, 91, 91, 1)",
    fontSize: scaleFont(16),
    fontWeight: "400",
    lineHeight: scaleFont(22),
    fontFamily: "Inter",
    textAlign: "center",
  },
  amountText: {
    color: "rgba(18, 18, 18, 1)",
    fontSize: scaleFont(27),
    fontWeight: "700",
    lineHeight: scaleFont(31.5),
    fontFamily: "Inter",
    textAlign: "center",
  },
  bottomButtonContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: scaleWidth(16),
    paddingBottom: scaleHeight(20),
    paddingTop: scaleHeight(10),
  },
  doneButton: {
    backgroundColor: "#34AA44", // Green color matching the design
    width: "100%",
    height: scaleHeight(48),
    borderRadius: scaleRadius(18),
    justifyContent: "center",
    alignItems: "center",
  },
  doneButtonText: {
    color: "rgba(255, 255, 255, 1)",
    fontSize: scaleFont(14),
    fontWeight: "700",
    lineHeight: scaleFont(20),
    fontFamily: "Inter",
    textAlign: "center",
  },
});
