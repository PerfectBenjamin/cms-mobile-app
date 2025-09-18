/**
 * SavingsLimitsCard Component
 * Displays savings goal information with progress bar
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

/**
 * SavingsLimitsCard component for displaying savings goals
 * @param {Object} props - Component props
 * @param {string} props.title - Title for the savings goal
 * @param {string} props.amount - Goal amount
 * @param {string} props.spentAmount - Amount spent
 * @param {number} props.progress - Progress percentage (0-100)
 * @param {function} [props.onArrowPress] - Callback when arrow button is pressed
 */
const SavingsLimitsCard = ({
  title = "Savings Goal #1",
  amount = "₦110,000",
  spentAmount = "Spent ₦55,000.00",
  progress = 50,
  onArrowPress,
}) => {
  return (
    <View style={styles.savingsLimitsContainer}>
      <View style={styles.savingsLimitCard}>
        <View style={styles.progressContainer}>
          <View style={styles.progressSection}>
            <View style={styles.savingsLimitHeader}>
              <Text style={styles.savingsLimitTitle}>{title}</Text>
              <Text style={styles.savingsLimitAmount}>{amount}</Text>
            </View>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${progress}%` }]} />
            </View>
          </View>
          <TouchableOpacity
            style={styles.arrowButton}
            onPress={onArrowPress}
            activeOpacity={0.7}
          >
            <Ionicons name="chevron-forward" size={16} color="#1C1B1F" />
          </TouchableOpacity>
        </View>
        <Text style={styles.spentAmount}>{spentAmount}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  savingsLimitsContainer: {
    marginHorizontal: scaleWidth(22),
    marginBottom: scaleHeight(20),
  },
  savingsLimitCard: {
    position: "relative",
  },
  savingsLimitHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: scaleHeight(12),
  },
  savingsLimitTitle: {
    fontSize: scaleFont(14),
    fontWeight: "700",
    color: "#121212",
  },
  savingsLimitAmount: {
    fontSize: scaleFont(14),
    fontWeight: "700",
    color: "#121212",
  },
  progressContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: scaleHeight(12),
    gap: scaleWidth(12),
  },
  progressSection: {
    flex: 1,
  },
  progressBar: {
    height: scaleHeight(2),
    backgroundColor: "#E9E9EA",
    borderRadius: scaleRadius(1),
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#4CAF50",
    borderRadius: scaleRadius(1),
  },
  spentAmount: {
    fontSize: scaleFont(12),
    color: "#666666",
    fontWeight: "400",
  },
  arrowButton: {
    width: scaleWidth(24),
    height: scaleHeight(24),
    backgroundColor: "#D9D9D9",
    borderRadius: scaleRadius(12),
    alignItems: "center",
    justifyContent: "center",
    marginTop: scaleHeight(24),
  },
});

export default SavingsLimitsCard;
