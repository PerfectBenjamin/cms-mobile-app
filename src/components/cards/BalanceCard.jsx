/**
 * BalanceCard Component
 * Displays user's account balance with decorative elements
 */

import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  scaleWidth,
  scaleHeight,
  scaleFont,
  scaleRadius,
} from "../../utils/responsive";
// Removed unused imports
import { formatCurrency } from "../../utils/formatters";

/**
 * BalanceCard component for displaying user's account balance
 * @param {Object} props - Component props
 * @param {number} props.balance - User's account balance
 * @param {function} [props.onToggleVisibility] - Callback to toggle balance visibility
 * @param {boolean} [props.isVisible=true] - Whether balance is visible
 */
const BalanceCard = ({ balance, onToggleVisibility, isVisible = true }) => {
  return (
    <View style={styles.container}>
      {/* Header with balance label and visibility toggle */}
      <View style={styles.header}>
        <Text style={styles.balanceLabel}>Balance</Text>
        <TouchableOpacity
          style={styles.eyeButton}
          onPress={onToggleVisibility}
          activeOpacity={0.7}
        >
          <Ionicons name="eye-outline" size={16} color="white" />
        </TouchableOpacity>
      </View>

      {/* Balance amount */}
      <Text style={styles.balanceAmount}>
        {isVisible ? formatCurrency(balance) : "********"}
      </Text>

      {/* Decorative curves */}
      <View style={styles.curve1} />
      <View style={styles.curve2} />
      <View style={styles.curve3} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#031A6E",
    borderRadius: scaleRadius(17.44),
    padding: scaleWidth(16),
    marginHorizontal: scaleWidth(16),
    marginBottom: scaleHeight(20),
    minHeight: scaleHeight(90),
    position: "relative",
    overflow: "hidden",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: scaleHeight(8),
  },
  balanceLabel: {
    fontSize: scaleFont(12),
    fontWeight: "400",
    color: "white",
  },
  eyeButton: {
    padding: scaleWidth(5),
    marginLeft: scaleWidth(8),
  },
  balanceAmount: {
    fontSize: scaleFont(27),
    fontWeight: "700",
    color: "white",
    lineHeight: scaleFont(31.5),
  },
  curve1: {
    position: "absolute",
    top: -32,
    right: -20,
    width: 327,
    height: 58,
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.2)",
    borderTopLeftRadius: 200,
    borderTopRightRadius: 200,
  },
  curve2: {
    position: "absolute",
    top: -61,
    right: -39,
    width: 327,
    height: 68,
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.2)",
    borderTopLeftRadius: 200,
    borderTopRightRadius: 200,
  },
  curve3: {
    position: "absolute",
    top: -48,
    right: -31,
    width: 326,
    height: 61,
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.2)",
    borderTopLeftRadius: 200,
    borderTopRightRadius: 200,
  },
});

export default BalanceCard;
