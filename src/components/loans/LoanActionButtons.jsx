/**
 * LoanActionButtons Component
 * Action buttons for quick loans and long loans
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
 * LoanActionButtons component for loan action buttons
 * @param {Object} props - Component props
 * @param {function} [props.onQuickLoansPress] - Callback when quick loans button is pressed
 * @param {function} [props.onLongLoansPress] - Callback when long loans button is pressed
 */
const LoanActionButtons = ({ onQuickLoansPress, onLongLoansPress }) => {
  return (
    <View style={styles.actionButtonsContainer}>
      <TouchableOpacity
        style={styles.actionButton}
        onPress={onQuickLoansPress}
        activeOpacity={0.7}
      >
        <Text style={styles.actionButtonText}>Quick Loans</Text>
        <Ionicons name="rocket" size={16} color="white" />
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.actionButton}
        onPress={onLongLoansPress}
        activeOpacity={0.7}
      >
        <Text style={styles.actionButtonText}>Long Loans</Text>
        <Ionicons name="hourglass" size={16} color="white" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  actionButtonsContainer: {
    flexDirection: "row",
    gap: scaleWidth(24),
    marginHorizontal: scaleWidth(16),
    marginBottom: scaleHeight(20),
  },
  actionButton: {
    flex: 1,
    backgroundColor: "#121212",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: scaleWidth(5),
    paddingVertical: scaleHeight(9),
    paddingHorizontal: scaleWidth(20),
    borderRadius: scaleRadius(7),
  },
  actionButtonText: {
    fontSize: scaleFont(12),
    fontWeight: "700",
    color: "white",
  },
});

export default LoanActionButtons;
