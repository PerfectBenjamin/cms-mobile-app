/**
 * SavingsActionButtons Component
 * Action buttons for Add Vault and Create Goal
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
 * SavingsActionButtons component for savings action buttons
 * @param {Object} props - Component props
 * @param {function} [props.onAddVaultPress] - Callback when add vault button is pressed
 * @param {function} [props.onCreateGoalPress] - Callback when create goal button is pressed
 */
const SavingsActionButtons = ({ onAddVaultPress, onCreateGoalPress }) => {
  return (
    <View style={styles.actionButtonsContainer}>
      <TouchableOpacity
        style={styles.actionButton}
        onPress={onAddVaultPress}
        activeOpacity={0.7}
      >
        <Text style={styles.actionButtonText}>Add Vault</Text>
        <Ionicons name="add-circle" size={16} color="white" />
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.actionButton}
        onPress={onCreateGoalPress}
        activeOpacity={0.7}
      >
        <Text style={styles.actionButtonText}>Create Goal</Text>
        <Ionicons name="flag" size={16} color="white" />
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

export default SavingsActionButtons;
