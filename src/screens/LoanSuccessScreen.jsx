/**
 * Loan Success Screen
 * Displays confirmation after successful loan application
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
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "expo-router";

// Import utilities
import {
  scaleWidth,
  scaleHeight,
  scaleFont,
  scaleRadius,
} from "../utils/responsive";

/**
 * LoanSuccessScreen component
 * Displays the loan application success confirmation screen
 * @param {Object} props - Component props
 * @param {string} [props.loanType] - Type of loan (Quick Loan or Long Loan)
 * @param {string} [props.amount] - The loan amount
 * @param {function} [props.onDone] - Callback when done button is pressed
 * @param {function} [props.onBack] - Callback when back button is pressed
 */
export default function LoanSuccessScreen({
  loanType = "Quick Loan",
  amount = "₦23,000.00",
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
          {/* Money Bag Icon Container */}
          <View style={styles.iconContainer}>
            <View style={styles.moneyBagIconBackground}>
              <Ionicons name="wallet" size={60} color="white" />
            </View>
          </View>

          {/* Success Message and Status */}
          <View style={styles.textContainer}>
            <Text style={styles.successText}>Successful Loan Application</Text>
            <Text style={styles.statusText}>Under Review</Text>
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
    marginBottom: scaleHeight(24),
  },
  moneyBagIconBackground: {
    backgroundColor: "#8B1C1C", // Same red as loan pages
    width: scaleWidth(136),
    height: scaleWidth(136),
    borderRadius: scaleWidth(68),
    justifyContent: "center",
    alignItems: "center",
    padding: scaleWidth(38),
  },
  textContainer: {
    alignItems: "center",
    gap: scaleHeight(8),
    width: "100%",
  },
  successText: {
    color: "rgba(91, 91, 91, 1)", // Medium grey color
    fontSize: scaleFont(16),
    fontWeight: "400",
    lineHeight: scaleFont(22),
    fontFamily: "Inter",
    textAlign: "center",
  },
  statusText: {
    color: "rgba(0, 0, 0, 1)", // Black color
    fontSize: scaleFont(20),
    fontWeight: "700",
    lineHeight: scaleFont(28),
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
    backgroundColor: "#8B1C1C", // Same red as loan pages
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

