/**
 * Long Loan Page - Apply for a Long Loan
 * This screen allows users to apply for a long loan with amount, tenor, and purpose selection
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
import LoanSuccessScreen from "./LoanSuccessScreen";

// Import utilities
import {
  scaleWidth,
  scaleHeight,
  scaleFont,
  scaleRadius,
} from "../utils/responsive";

// Mock data - In a real app, this would come from an API or state management
const MOCK_LONG_LOAN_LIMIT = 300000.0;

// Loan tenor options for long loans
const LOAN_TENOR_OPTIONS = [
  { id: "1month", label: "1 month", value: "1month" },
  { id: "2months", label: "2 months", value: "2months" },
  { id: "3months", label: "3 months", value: "3months" },
];

// Loan purpose options
const LOAN_PURPOSE_OPTIONS = [
  { id: "educational", label: "Educational", value: "educational" },
  { id: "personal", label: "Personal", value: "personal" },
  { id: "business", label: "Business", value: "business" },
  { id: "medical", label: "Medical", value: "medical" },
  { id: "emergency", label: "Emergency", value: "emergency" },
];

/**
 * LongLoanPage component
 * Displays the long loan application screen
 * @param {Object} props - Component props
 * @param {function} [props.onBack] - Callback when back button is pressed
 * @param {function} [props.onApply] - Callback when apply button is pressed
 */
export default function LongLoanPage({ onBack, onApply }) {
  const [loanAmount, setLoanAmount] = useState("₦0.00");
  const [selectedTenor, setSelectedTenor] = useState("2months");
  const [selectedPurpose, setSelectedPurpose] = useState("educational");
  const [showPurposeDropdown, setShowPurposeDropdown] = useState(false);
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
    setLoanAmount(text);
  }, []);

  /**
   * Handle amount blur (when user finishes editing)
   */
  const handleAmountBlur = useCallback(() => {
    // Format only when user finishes editing
    const numericValue = loanAmount.replace(/[^\d.]/g, "");

    if (!numericValue || numericValue === "0") {
      setLoanAmount("₦0.00");
      return;
    }

    const number = parseFloat(numericValue);

    if (!isNaN(number)) {
      const formatted = `₦${number.toLocaleString("en-NG", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`;
      setLoanAmount(formatted);
    } else {
      setLoanAmount("₦0.00");
    }
  }, [loanAmount]);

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
    if (loanAmount === "₦0.00") {
      setLoanAmount("");
    }
  }, [loanAmount]);

  /**
   * Handle tenor selection
   */
  const handleTenorSelect = useCallback((tenorValue) => {
    setSelectedTenor(tenorValue);
  }, []);

  /**
   * Handle purpose selection
   */
  const handlePurposeSelect = useCallback((purposeValue) => {
    setSelectedPurpose(purposeValue);
    setShowPurposeDropdown(false);
  }, []);

  /**
   * Handle back button press
   */
  const handleBackPress = useCallback(() => {
    if (onBack) {
      onBack();
    }
  }, [onBack]);

  /**
   * Handle apply button press
   */
  const handleApplyPress = useCallback(() => {
    console.log("Apply pressed with:", {
      amount: loanAmount,
      tenor: selectedTenor,
      purpose: selectedPurpose,
    });
    // Show success screen instead of calling onApply immediately
    setShowSuccessScreen(true);
  }, [loanAmount, selectedTenor, selectedPurpose]);

  /**
   * Handle success screen done button press
   */
  const handleSuccessDone = useCallback(() => {
    setShowSuccessScreen(false);
    if (onApply) {
      onApply({
        amount: loanAmount,
        tenor: selectedTenor,
        purpose: selectedPurpose,
      });
    }
  }, [loanAmount, selectedTenor, selectedPurpose, onApply]);

  /**
   * Handle success screen back button press
   */
  const handleSuccessBack = useCallback(() => {
    setShowSuccessScreen(false);
  }, []);

  /**
   * Get selected tenor label
   */
  const getSelectedTenorLabel = useCallback(() => {
    const tenor = LOAN_TENOR_OPTIONS.find((t) => t.value === selectedTenor);
    return tenor ? tenor.label : "2 months";
  }, [selectedTenor]);

  /**
   * Get selected purpose label
   */
  const getSelectedPurposeLabel = useCallback(() => {
    const purpose = LOAN_PURPOSE_OPTIONS.find(
      (p) => p.value === selectedPurpose
    );
    return purpose ? purpose.label : "Educational";
  }, [selectedPurpose]);

  // Show success screen if loan application was successful
  if (showSuccessScreen) {
    return (
      <LoanSuccessScreen
        loanType="Long Loan"
        amount={loanAmount}
        onDone={handleSuccessDone}
        onBack={handleSuccessBack}
      />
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
          <Text style={styles.headerTitle}>Long Loan</Text>
        </View>

        {/* Main Content */}
        <View style={styles.mainContent}>
          <Text style={styles.enterAmountText}>Enter Loan Amount</Text>
          <Text style={styles.limitText}>
            Your Long Loan Limit is: ₦{MOCK_LONG_LOAN_LIMIT.toLocaleString()}
          </Text>
          <Text style={styles.detailsText}>
            Please provide your details for your loan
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
                value={loanAmount}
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

          {/* Loan Details Card */}
          <View style={styles.loanDetailsCard}>
            {/* Loan Tenor Section */}
            <View style={styles.loanSection}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Loan Tenor</Text>
                <Text style={styles.selectedValue}>
                  {getSelectedTenorLabel()}
                </Text>
              </View>
              <View style={styles.tenorButtons}>
                {LOAN_TENOR_OPTIONS.map((tenor) => (
                  <TouchableOpacity
                    key={tenor.id}
                    style={[
                      styles.tenorButton,
                      selectedTenor === tenor.value &&
                        styles.tenorButtonSelected,
                    ]}
                    onPress={() => handleTenorSelect(tenor.value)}
                    activeOpacity={0.7}
                  >
                    <Text
                      style={[
                        styles.tenorButtonText,
                        selectedTenor === tenor.value &&
                          styles.tenorButtonTextSelected,
                      ]}
                    >
                      {tenor.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Loan Purpose Section */}
            <View style={styles.loanSection}>
              <Text style={styles.loanPurposeTitle}>Loan Purpose</Text>
              <TouchableOpacity
                style={styles.purposeSelector}
                onPress={() => setShowPurposeDropdown(!showPurposeDropdown)}
                activeOpacity={0.7}
              >
                <Text style={styles.purposeText}>
                  {getSelectedPurposeLabel()}
                </Text>
                <Ionicons name="chevron-down" size={16} color="#1C1B1F" />
              </TouchableOpacity>

              {/* Purpose Dropdown */}
              {showPurposeDropdown && (
                <View style={styles.purposeDropdown}>
                  {LOAN_PURPOSE_OPTIONS.map((purpose) => (
                    <TouchableOpacity
                      key={purpose.id}
                      style={styles.purposeOption}
                      onPress={() => handlePurposeSelect(purpose.value)}
                      activeOpacity={0.7}
                    >
                      <Text style={styles.purposeOptionText}>
                        {purpose.label}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Apply Button - Fixed at bottom */}
      <View style={styles.bottomButtonContainer}>
        <TouchableOpacity style={styles.applyButton} onPress={handleApplyPress}>
          <Text style={styles.applyButtonText}>Apply</Text>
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
  limitText: {
    color: "rgba(91, 91, 91, 1)",
    fontSize: scaleFont(12),
    fontWeight: "400",
    lineHeight: scaleFont(22),
    fontFamily: "Inter",
    marginBottom: scaleHeight(4),
  },
  detailsText: {
    color: "rgba(91, 91, 91, 1)",
    fontSize: scaleFont(12),
    fontWeight: "400",
    lineHeight: scaleFont(22),
    fontFamily: "Inter",
    marginBottom: scaleHeight(24),
  },
  amountContainer: {
    backgroundColor: "#8B1C1C", // Same red as loan page
    width: "100%",
    height: scaleHeight(90),
    borderRadius: scaleRadius(17.44),
    padding: scaleWidth(16),
    position: "relative",
    overflow: "hidden",
    marginBottom: scaleHeight(24),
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
  loanDetailsCard: {
    backgroundColor: "rgba(255, 255, 255, 1)",
    borderRadius: scaleRadius(12),
    padding: scaleWidth(16),
    marginBottom: scaleHeight(20),
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  loanSection: {
    marginBottom: scaleHeight(20),
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: scaleHeight(12),
  },
  sectionTitle: {
    color: "rgba(0, 0, 0, 1)",
    fontSize: scaleFont(14),
    fontWeight: "500",
    lineHeight: scaleFont(20),
    fontFamily: "Inter",
  },
  loanPurposeTitle: {
    color: "rgba(0, 0, 0, 1)",
    fontSize: scaleFont(14),
    fontWeight: "500",
    lineHeight: scaleFont(20),
    fontFamily: "Inter",
    paddingBottom: scaleHeight(8),
  },
  selectedValue: {
    color: "rgba(0, 0, 0, 1)",
    fontSize: scaleFont(12),
    fontWeight: "400",
    lineHeight: scaleFont(18),
    fontFamily: "Inter",
  },
  tenorButtons: {
    flexDirection: "row",
    gap: scaleWidth(8),
  },
  tenorButton: {
    flex: 1,
    backgroundColor: "rgba(255, 255, 255, 1)",
    borderWidth: 1,
    borderColor: "rgba(0, 0, 0, 1)",
    borderRadius: scaleRadius(8),
    paddingVertical: scaleHeight(8),
    paddingHorizontal: scaleWidth(12),
    alignItems: "center",
  },
  tenorButtonSelected: {
    backgroundColor: "#8B1C1C",
    borderColor: "#8B1C1C",
  },
  tenorButtonText: {
    color: "rgba(0, 0, 0, 1)",
    fontSize: scaleFont(12),
    fontWeight: "500",
    lineHeight: scaleFont(16),
    fontFamily: "Inter",
  },
  tenorButtonTextSelected: {
    color: "rgba(255, 255, 255, 1)",
  },
  purposeSelector: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 1)",
    borderWidth: 1,
    borderColor: "rgba(229, 231, 235, 1)",
    borderRadius: scaleRadius(8),
    paddingVertical: scaleHeight(12),
    paddingHorizontal: scaleWidth(12),
  },
  purposeText: {
    color: "rgba(0, 0, 0, 1)",
    fontSize: scaleFont(14),
    fontWeight: "500",
    lineHeight: scaleFont(20),
    fontFamily: "Inter",
  },
  purposeDropdown: {
    position: "absolute",
    top: scaleHeight(45),
    left: 0,
    right: 0,
    backgroundColor: "rgba(255, 255, 255, 1)",
    borderWidth: 1,
    borderColor: "rgba(229, 231, 235, 1)",
    borderRadius: scaleRadius(8),
    zIndex: 1000,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  purposeOption: {
    paddingVertical: scaleHeight(12),
    paddingHorizontal: scaleWidth(12),
    borderBottomWidth: 1,
    borderBottomColor: "rgba(229, 231, 235, 1)",
  },
  purposeOptionText: {
    color: "rgba(0, 0, 0, 1)",
    fontSize: scaleFont(14),
    fontWeight: "400",
    lineHeight: scaleFont(20),
    fontFamily: "Inter",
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
  applyButton: {
    backgroundColor: "#8B1C1C", // Same red as loan page
    width: "100%",
    height: scaleHeight(48),
    borderRadius: scaleRadius(18),
    justifyContent: "center",
    alignItems: "center",
  },
  applyButtonText: {
    color: "rgba(255, 255, 255, 1)",
    fontSize: scaleFont(14),
    fontWeight: "700",
    lineHeight: scaleFont(20),
    fontFamily: "Inter",
    textAlign: "center",
  },
});
