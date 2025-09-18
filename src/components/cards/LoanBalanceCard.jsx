import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  scaleWidth,
  scaleHeight,
  scaleFont,
  scaleRadius,
} from "../../utils/responsive";

const LoanBalanceCard = ({
  label = "Active Loan Balance",
  amount = "₦150,000.45",
  onEyePress,
  isVisible = true,
}) => {
  return (
    <View style={styles.balanceCard}>
      {/* Header with balance label and visibility toggle */}
      <View style={styles.balanceHeader}>
        <Text style={styles.balanceLabel}>{label}</Text>
        <TouchableOpacity
          style={styles.eyeButton}
          activeOpacity={0.7}
          onPress={onEyePress}
        >
          <Ionicons name="eye-outline" size={16} color="white" />
        </TouchableOpacity>
      </View>

      {/* Balance amount */}
      <Text style={styles.balanceAmount}>
        {isVisible ? amount : "********"}
      </Text>

      {/* Decorative curves */}
      <View style={styles.curve1} />
      <View style={styles.curve2} />
      <View style={styles.curve3} />
    </View>
  );
};

const styles = StyleSheet.create({
  balanceCard: {
    backgroundColor: "#8B1C1C",
    borderRadius: scaleRadius(17.44),
    padding: scaleWidth(16),
    marginHorizontal: scaleWidth(16),
    marginBottom: scaleHeight(20),
    minHeight: scaleHeight(90),
    position: "relative",
    overflow: "hidden",
  },
  balanceHeader: {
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

export default LoanBalanceCard;
