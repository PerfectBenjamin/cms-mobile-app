/**
 * SavingsGoalCard Component
 * Displays the current savings goal with progress bar
 */

import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { scaleWidth, scaleHeight, scaleFont } from "../../utils/responsive";

/**
 * SavingsGoalCard component for displaying savings goal progress
 * @param {Object} props - Component props
 * @param {Object} props.goal - Goal data object
 * @param {string} props.goal.title - Goal title
 * @param {number} props.goal.spent - Amount spent so far
 * @param {number} props.goal.target - Target amount
 * @param {number} props.goal.progress - Progress percentage (0-100)
 * @param {function} props.onGoalPress - Callback when goal is pressed
 */
const SavingsGoalCard = ({ goal, onGoalPress }) => {
  /**
   * Format currency amount
   * @param {number} amount - Amount to format
   * @returns {string} Formatted currency string
   */
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <View style={styles.container}>
      {/* Goal header */}
      <View style={styles.header}>
        <Text style={styles.title}>{goal.title}</Text>
        <TouchableOpacity
          style={styles.arrowButton}
          onPress={onGoalPress}
          activeOpacity={0.7}
        >
          <Ionicons
            name="chevron-forward"
            size={scaleFont(20)}
            color="#4CAF50"
          />
        </TouchableOpacity>
      </View>

      {/* Progress section */}
      <View style={styles.progressSection}>
        {/* Progress bar container */}
        <View style={styles.progressBarContainer}>
          <View style={styles.progressBar}>
            <View
              style={[styles.progressFill, { width: `${goal.progress}%` }]}
            />
          </View>
        </View>

        {/* Amount labels */}
        <View style={styles.amountLabels}>
          <Text style={styles.spentAmount}>
            Spent {formatCurrency(goal.spent)}
          </Text>
          <Text style={styles.targetAmount}>{formatCurrency(goal.target)}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "white",
    marginHorizontal: scaleWidth(16),
    marginBottom: scaleHeight(16),
    borderRadius: scaleWidth(12),
    paddingHorizontal: scaleWidth(20),
    paddingVertical: scaleHeight(16),
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: scaleHeight(12),
  },
  title: {
    fontSize: scaleFont(16),
    fontWeight: "600",
    color: "#1C1C1C",
  },
  arrowButton: {
    width: scaleWidth(32),
    height: scaleWidth(32),
    borderRadius: scaleWidth(16),
    backgroundColor: "#F0F8F0",
    justifyContent: "center",
    alignItems: "center",
  },
  progressSection: {
    gap: scaleHeight(8),
  },
  progressBarContainer: {
    width: "100%",
  },
  progressBar: {
    height: scaleHeight(8),
    backgroundColor: "#E8F5E8",
    borderRadius: scaleWidth(4),
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#4CAF50",
    borderRadius: scaleWidth(4),
  },
  amountLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  spentAmount: {
    fontSize: scaleFont(14),
    fontWeight: "500",
    color: "#666666",
  },
  targetAmount: {
    fontSize: scaleFont(14),
    fontWeight: "600",
    color: "#1C1C1C",
  },
});

export default SavingsGoalCard;
