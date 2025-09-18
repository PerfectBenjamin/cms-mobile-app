/**
 * ConfirmVaultPage Component
 * Confirmation screen for creating a new savings vault
 */

import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StatusBar,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import {
  scaleWidth,
  scaleHeight,
  scaleFont,
  scaleRadius,
} from "../utils/responsive";

/**
 * ConfirmVaultPage component for confirming vault creation
 * @param {Object} props - Component props
 * @param {Object} props.vaultOption - Selected vault option data
 * @param {function} [props.onBackPress] - Callback when back button is pressed
 * @param {function} [props.onCancelPress] - Callback when cancel button is pressed
 * @param {function} [props.onCreatePress] - Callback when create button is pressed
 */
const ConfirmVaultPage = ({
  vaultOption = {
    id: "regular-savings",
    title: "Regular Savings",
    description: "Save anytime, withdraw anytime.",
    iconName: "business",
  },
  onBackPress,
  onCancelPress,
  onCreatePress,
}) => {
  const [vaultName, setVaultName] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  const handleBackPress = () => {
    if (onBackPress) {
      onBackPress();
    }
  };

  const handleCancelPress = () => {
    if (onCancelPress) {
      onCancelPress();
    }
  };

  const handleCreatePress = () => {
    if (onCreatePress) {
      onCreatePress({ ...vaultOption, name: vaultName });
    }
  };

  const getVaultDetails = (vaultId) => {
    const details = {
      "regular-savings": {
        interestRate: "No Interest",
        frequency: "Locked",
        startDate: "Mar 25, 2025",
        endDate: "Not Applicable",
      },
      "fixed-savings": {
        interestRate: "5.5%",
        frequency: "Locked",
        startDate: "Mar 25, 2025",
        endDate: "Mar 25, 2026",
      },
      "emergency-fund": {
        interestRate: "No Interest",
        frequency: "Flexible",
        startDate: "Mar 25, 2025",
        endDate: "Not Applicable",
      },
      autosave: {
        interestRate: "2.0%",
        frequency: "Monthly",
        startDate: "Mar 25, 2025",
        endDate: "Not Applicable",
      },
    };
    return details[vaultId] || details["regular-savings"];
  };

  const vaultDetails = getVaultDetails(vaultOption.id);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="white" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={handleBackPress}
          activeOpacity={0.7}
        >
          <Ionicons name="chevron-back" size={20} color="#1C1B1F" />
        </TouchableOpacity>
        <Text style={styles.pageTitle}>Confirm</Text>
        <View style={styles.headerSpacer} />
      </View>

      {/* Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Vault Card */}
        <View style={styles.vaultCard}>
          <View style={styles.vaultIconContainer}>
            <Ionicons name={vaultOption.iconName} size={40} color="white" />
          </View>
          <View style={styles.waveDecoration} />
        </View>

        {/* Edit Name Field */}
        <View style={styles.nameFieldContainer}>
          <TextInput
            style={styles.nameInput}
            value={vaultName}
            onChangeText={setVaultName}
            onFocus={() => setIsEditing(true)}
            onBlur={() => setIsEditing(false)}
            placeholder="Edit Name..."
            placeholderTextColor="rgba(0, 0, 0, 0.5)"
            autoFocus={false}
          />
        </View>

        {/* Details Section */}
        <View style={styles.detailsContainer}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Interest Rate</Text>
            <Text style={styles.detailValue}>{vaultDetails.interestRate}</Text>
          </View>
          <View style={styles.detailSeparator} />

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Frequency</Text>
            <Text style={styles.detailValue}>{vaultDetails.frequency}</Text>
          </View>
          <View style={styles.detailSeparator} />

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Start Date</Text>
            <Text style={styles.detailValue}>{vaultDetails.startDate}</Text>
          </View>
          <View style={styles.detailSeparator} />

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>End Date</Text>
            <Text style={styles.detailValue}>{vaultDetails.endDate}</Text>
          </View>
        </View>
      </ScrollView>

      {/* Action Buttons */}
      <View style={styles.actionButtonsContainer}>
        <TouchableOpacity
          style={styles.cancelButton}
          onPress={handleCancelPress}
          activeOpacity={0.7}
        >
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.createButton}
          onPress={handleCreatePress}
          activeOpacity={0.7}
        >
          <Text style={styles.createButtonText}>Create</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: scaleWidth(16),
    paddingVertical: scaleHeight(16),
    position: "relative",
    backgroundColor: "white",
    paddingTop: Platform.OS === "ios" ? scaleHeight(8) : scaleHeight(16),
  },
  backButton: {
    position: "absolute",
    left: scaleWidth(16),
    width: scaleWidth(22),
    height: scaleWidth(22),
    justifyContent: "center",
    alignItems: "center",
  },
  pageTitle: {
    color: "rgba(28, 28, 28, 1)",
    fontSize: scaleFont(16),
    fontWeight: "700",
    lineHeight: scaleFont(22),
    fontFamily: "Inter",
    textAlign: "center",
  },
  headerSpacer: {
    width: scaleWidth(22),
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: scaleWidth(16),
    paddingTop: scaleHeight(16),
    paddingBottom: scaleHeight(20),
  },
  vaultCard: {
    backgroundColor: "#4CAF50",
    borderRadius: scaleRadius(17.44),
    height: scaleHeight(120),
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    overflow: "hidden",
    marginBottom: scaleHeight(24),
  },
  vaultIconContainer: {
    width: scaleWidth(60),
    height: scaleWidth(60),
    borderRadius: scaleWidth(30),
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  waveDecoration: {
    position: "absolute",
    bottom: scaleHeight(-10),
    right: scaleWidth(-10),
    width: scaleWidth(100),
    height: scaleHeight(50),
    opacity: 0.3,
    // Decorative wave pattern
    borderBottomWidth: 2,
    borderBottomColor: "rgba(255, 255, 255, 0.3)",
    borderBottomLeftRadius: scaleWidth(50),
    borderBottomRightRadius: scaleWidth(50),
  },
  nameFieldContainer: {
    marginBottom: scaleHeight(24),
  },
  nameInput: {
    backgroundColor: "transparent",
    borderWidth: 0,
    paddingVertical: scaleHeight(12),
    paddingHorizontal: scaleWidth(12),
    fontSize: scaleFont(14),
    fontWeight: "400",
    color: "rgba(0, 0, 0, 1)",
    fontFamily: "Inter",
    textAlign: "center",
  },
  detailsContainer: {
    backgroundColor: "white",
    paddingHorizontal: scaleWidth(16),
    paddingVertical: scaleHeight(20),
  },
  detailRow: {
    paddingVertical: scaleHeight(16),
  },
  detailLabel: {
    fontSize: scaleFont(14),
    fontWeight: "500",
    color: "rgba(0, 0, 0, 1)",
    fontFamily: "Inter",
    marginBottom: scaleHeight(8),
  },
  detailValue: {
    fontSize: scaleFont(14),
    fontWeight: "400",
    color: "rgba(0, 0, 0, 1)",
    fontFamily: "Inter",
  },
  detailSeparator: {
    height: 1,
    backgroundColor: "rgba(229, 231, 235, 1)",
    marginVertical: scaleHeight(8),
  },
  actionButtonsContainer: {
    flexDirection: "row",
    paddingHorizontal: scaleWidth(16),
    paddingVertical: scaleHeight(16),
    gap: scaleWidth(12),
  },
  cancelButton: {
    flex: 1,
    backgroundColor: "rgba(229, 231, 235, 1)",
    borderRadius: scaleRadius(18),
    height: scaleHeight(48),
    alignItems: "center",
    justifyContent: "center",
  },
  cancelButtonText: {
    fontSize: scaleFont(14),
    fontWeight: "700",
    color: "rgba(0, 0, 0, 1)",
    fontFamily: "Inter",
    textAlign: "center",
  },
  createButton: {
    flex: 1,
    backgroundColor: "#4CAF50",
    borderRadius: scaleRadius(18),
    height: scaleHeight(48),
    alignItems: "center",
    justifyContent: "center",
  },
  createButtonText: {
    fontSize: scaleFont(14),
    fontWeight: "700",
    color: "white",
    fontFamily: "Inter",
    textAlign: "center",
  },
});

export default ConfirmVaultPage;
