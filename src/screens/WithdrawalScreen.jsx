/**
 * Withdrawal Page - Enter Withdrawal Amount
 * This screen allows users to enter the amount they want to withdraw
 */

import React, { useState, useCallback, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar as RNStatusBar,
  Image,
  ScrollView,
  Platform,
  TextInput,
  BackHandler,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "expo-router";
import WithdrawalSuccessScreen from "./WithdrawalSuccessScreen";
import ScreenSlideAnimation from "../components/animations/ScreenSlideAnimation";

// Import utilities
import {
  scaleWidth,
  scaleHeight,
  scaleFont,
  scaleRadius,
} from "../utils/responsive";

// Mock data - In a real app, this would come from an API or state management
const MOCK_USER = {
  balance: 130000.45,
};

/**
 * WithdrawalPage component
 * Displays the withdrawal amount entry screen
 * @param {Object} props - Component props
 * @param {function} [props.onBack] - Callback when back button is pressed
 * @param {function} [props.onNext] - Callback when next button is pressed
 */
export default function WithdrawalPage({ onBack, onNext }) {
  const [withdrawalAmount, setWithdrawalAmount] = useState("₦0.00");
  const [showSuccessScreen, setShowSuccessScreen] = useState(false);
  const textInputRef = useRef(null);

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
   * Handle amount change
   */
  const handleAmountChange = useCallback((text) => {
    // Allow typing without immediate formatting
    setWithdrawalAmount(text);
  }, []);

  /**
   * Handle amount blur (when user finishes editing)
   */
  const handleAmountBlur = useCallback(() => {
    // Format only when user finishes editing
    const numericValue = withdrawalAmount.replace(/[^\d.]/g, "");

    if (!numericValue || numericValue === "0") {
      setWithdrawalAmount("₦0.00");
      return;
    }

    const number = parseFloat(numericValue);

    if (!isNaN(number)) {
      const formatted = `₦${number.toLocaleString("en-NG", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`;
      setWithdrawalAmount(formatted);
    } else {
      setWithdrawalAmount("₦0.00");
    }
  }, [withdrawalAmount]);

  /**
   * Handle amount container press
   */
  const handleAmountContainerPress = useCallback(() => {
    if (textInputRef.current) {
      textInputRef.current.focus();
    }
  }, []);

  /**
   * Handle amount focus
   */
  const handleAmountFocus = useCallback(() => {
    // Clear the field when focused if it's the default value
    if (withdrawalAmount === "₦0.00") {
      setWithdrawalAmount("");
    }
  }, [withdrawalAmount]);

  /**
   * Handle back button press
   */
  const handleBackPress = useCallback(() => {
    if (onBack) {
      onBack();
    }
  }, [onBack]);

  /**
   * Handle next button press
   */
  const handleNextPress = useCallback(() => {
    console.log("Next pressed with amount:", withdrawalAmount);
    // Show success screen instead of calling onNext immediately
    setShowSuccessScreen(true);
  }, [withdrawalAmount]);

  /**
   * Handle success screen done button press
   */
  const handleSuccessDone = useCallback(() => {
    setShowSuccessScreen(false);
    if (onNext) {
      onNext(withdrawalAmount);
    }
  }, [withdrawalAmount, onNext]);

  /**
   * Handle success screen back button press
   */
  const handleSuccessBack = useCallback(() => {
    setShowSuccessScreen(false);
  }, []);

  // Show success screen if withdrawal was successful with slide animation
  if (showSuccessScreen) {
    return (
      <ScreenSlideAnimation type="modal" direction="right" isVisible={true}>
        <WithdrawalSuccessScreen
          amount={withdrawalAmount}
          onDone={handleSuccessDone}
          onBack={handleSuccessBack}
        />
      </ScreenSlideAnimation>
    );
  }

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
          <Text style={styles.headerTitle}>Withdraw</Text>
        </View>

        {/* Main Content */}
        <View style={styles.mainContent}>
          <Text style={styles.enterAmountText}>Enter Withdrawal Amount</Text>
          <Text style={styles.balanceText}>
            Your Total Balance: ₦{MOCK_USER.balance.toLocaleString()}
          </Text>

          {/* Amount Input Container */}
          <TouchableOpacity
            style={styles.amountContainer}
            onPress={handleAmountContainerPress}
            activeOpacity={0.8}
          >
            <View style={styles.amountDisplay}>
              <TextInput
                ref={textInputRef}
                style={styles.amountText}
                value={withdrawalAmount}
                onChangeText={handleAmountChange}
                onFocus={handleAmountFocus}
                onBlur={handleAmountBlur}
                placeholder="₦0.00"
                placeholderTextColor="rgba(255, 255, 255, 0.7)"
                keyboardType="numeric"
                textAlign="center"
                selectTextOnFocus
                returnKeyType="done"
                editable={true}
                multiline={false}
                autoCorrect={false}
                autoCapitalize="none"
                clearButtonMode="never"
              />
            </View>

            {/* Decorative Wave Patterns */}
            <View style={styles.wavePatterns}>
              <Image
                source={{
                  uri: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0nMTU5JyBoZWlnaHQ9JzIwNScgdmlld0JveD0nMCAwIDE1OSAyMDUnIGZpbGw9J25vbmUnIHhtbG5zPSdodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Zyc+CjxwYXRoIGQ9J00wLjgzODM2MiAyMDMuOTMyQzAuODM4MzYyIDIwMy45MzIgMjguNDg4MiAxNTEuMTQgNTkuNjQ2MiAxMzIuNTAyQzEwNS4zMDQgMTA1LjE5MSAxNjEuNjA2IDE0MC4yMDkgMjAyLjIwNCAxMDUuNzk2QzIzNy43MzYgNzUuNjc2NyAyNTkuMTc4IDAuMzk1Mzc5IDI1OS4xNzggMC4zOTUzNzknIHN0cm9rZT0nd2hpdGUnIHN0cm9rZS1vcGFjaXR5PScwLjInLz4KPC9zdmc+Cg==",
                }}
                style={styles.wave1}
              />
              <Image
                source={{
                  uri: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0nMTg0JyBoZWlnaHQ9JzE3NScgdmlld0JveD0nMCAwIDE4NCAxNzUnIGZpbGw9J25vbmUnIHhtbG5zPSdodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Zyc+CjxwYXRoIGQ9J00wLjQ2Mjg3OSAxNzQuNTFDMC40NjI4NzkgMTc0LjUxIDI4LjExMjcgMTIxLjcxNyA1OS4yNzA3IDEwMy4wNzlDMTA0LjkyOSA3NS43Njg1IDE3NS42MDkgMTE2LjM2NiAyMTYuMjA2IDgxLjk1MzJDMjUxLjczOSA1MS44MzM1IDI3Ny45NyAwLjc1MDc5NiAyNzcuOTcgMC43NTA3OTYnIHN0cm9rZT0nd2hpdGUnIHN0cm9rZS1vcGFjaXR5PScwLjInLz4KPC9zdmc+Cg==",
                }}
                style={styles.wave2}
              />
              <Image
                source={{
                  uri: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0nMTc1JyBoZWlnaHQ9JzE4Mycgdmlld0JveD0nMCAwIDE3NSAxODMnIGZpbGw9J25vbmUnIHhtbG5zPSdodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Zyc+CjxwYXRoIGQ9J00xLjAxMzYgMTgyLjM0OEMxLjAxMzYgMTgyLjM0OCAyOS4zMDEgMTM0LjUzNSA2MC40NTkxIDExNS44OThDMTA2LjExNyA4OC41ODcgMTc1LjY5MiAxMjEuODgyIDIxNi4yOSA4Ny40Njg4QzI1MS44MjIgNTcuMzQ5MSAyNzEuMzM3IDAuNjIwOTcxIDI3MS4zMzcgMC42MjA5NzEnIHN0cm9rZT0nd2hpdGUnIHN0cm9rZS1vcGFjaXR5PScwLjInLz4KPC9zdmc+Cg==",
                }}
                style={styles.wave3}
              />
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Next Button - Fixed at bottom */}
      <View style={styles.bottomButtonContainer}>
        <TouchableOpacity style={styles.nextButton} onPress={handleNextPress}>
          <Text style={styles.nextButtonText}>Next</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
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
    justifyContent: "center",
    paddingHorizontal: scaleWidth(16),
    paddingVertical: scaleHeight(16),
    position: "relative",
  },
  backButton: {
    position: "absolute",
    left: scaleWidth(16),
    width: scaleWidth(22),
    height: scaleWidth(22),
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: {
    color: "rgba(28, 28, 28, 1)",
    fontSize: scaleFont(16),
    fontWeight: "700",
    lineHeight: scaleFont(22),
    fontFamily: "Inter",
    textAlign: "center",
  },
  mainContent: {
    paddingHorizontal: scaleWidth(16),
  },
  enterAmountText: {
    color: "rgba(0, 0, 0, 1)",
    fontSize: scaleFont(16),
    fontWeight: "500",
    lineHeight: scaleFont(22),
    fontFamily: "Inter",
    marginBottom: scaleHeight(8),
  },
  balanceText: {
    color: "rgba(91, 91, 91, 1)",
    fontSize: scaleFont(12),
    fontWeight: "400",
    lineHeight: scaleFont(22),
    fontFamily: "Inter",
    marginBottom: scaleHeight(38),
  },
  amountContainer: {
    backgroundColor: "rgba(3, 26, 110, 1)",
    width: "100%",
    height: scaleHeight(90),
    borderRadius: scaleRadius(17.44),
    padding: scaleWidth(16),
    position: "relative",
    overflow: "hidden",
  },
  amountDisplay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  amountText: {
    color: "rgba(255, 255, 255, 1)",
    fontSize: scaleFont(27),
    fontWeight: "700",
    lineHeight: scaleFont(31.5),
    fontFamily: "Inter",
    textAlign: "center",
    padding: 0,
    margin: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    width: "100%",
    height: "100%",
  },
  wavePatterns: {
    position: "absolute",
    top: 0,
    right: 0,
    width: "100%",
    height: "100%",
    overflow: "hidden",
  },
  wave1: {
    position: "absolute",
    top: scaleHeight(-31.8),
    right: scaleWidth(-20.5),
    width: scaleWidth(327),
    height: scaleHeight(58),
    opacity: 0.2,
  },
  wave2: {
    position: "absolute",
    top: scaleHeight(-60.8),
    right: scaleWidth(-39.1),
    width: scaleWidth(327),
    height: scaleHeight(68),
    opacity: 0.2,
  },
  wave3: {
    position: "absolute",
    top: scaleHeight(-47.8),
    right: scaleWidth(-30.8),
    width: scaleWidth(326),
    height: scaleHeight(61),
    opacity: 0.2,
  },
  bottomButtonContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#f5f5f5",
    paddingHorizontal: scaleWidth(16),
    paddingBottom: scaleHeight(20),
    paddingTop: scaleHeight(10),
  },
  nextButton: {
    backgroundColor: "rgba(3, 26, 110, 1)",
    width: "100%",
    height: scaleHeight(48),
    borderRadius: scaleRadius(18),
    justifyContent: "center",
    alignItems: "center",
  },
  nextButtonText: {
    color: "rgba(255, 255, 255, 1)",
    fontSize: scaleFont(14),
    fontWeight: "700",
    lineHeight: scaleFont(20),
    fontFamily: "Inter",
    textAlign: "center",
  },
});
