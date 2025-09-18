/**
 * LoanLimitsCard Component
 * Displays quick loan limit information with progress bar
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
 * LoanLimitsCard component for displaying loan limits
 * @param {Object} props - Component props
 * @param {string} props.title - Title for the loan limit
 * @param {string} props.amount - Loan limit amount
 * @param {string} props.spentAmount - Amount spent
 * @param {number} props.progress - Progress percentage (0-100)
 * @param {function} [props.onArrowPress] - Callback when arrow button is pressed
 */
const LoanLimitsCard = ({
  title = "Quick Loan Limit",
  amount = "₦50,000",
  spentAmount = "Spent ₦23,405.00",
  progress = 50,
  onArrowPress,
}) => {
  return (
    <View style={styles.loanLimitsContainer}>
      <View style={styles.loanLimitCard}>
        <View style={styles.progressContainer}>
          <View style={styles.progressSection}>
            <View style={styles.loanLimitHeader}>
              <Text style={styles.loanLimitTitle}>{title}</Text>
              <Text style={styles.loanLimitAmount}>{amount}</Text>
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
  loanLimitsContainer: {
    marginHorizontal: scaleWidth(22),
    marginBottom: scaleHeight(20),
  },
  loanLimitCard: {
    position: "relative",
  },
  loanLimitHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: scaleHeight(12),
  },
  loanLimitTitle: {
    fontSize: scaleFont(14),
    fontWeight: "700",
    color: "#121212",
  },
  loanLimitAmount: {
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
    backgroundColor: "black",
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

export default LoanLimitsCard;
