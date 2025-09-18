/**
 * LoansSection Component
 * Section container for displaying lists of loans (active or under review)
 */

import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import LoanItemCard from "./LoanItemCard";
import {
  scaleWidth,
  scaleHeight,
  scaleFont,
  scaleRadius,
} from "../../utils/responsive";

/**
 * LoansSection component for displaying loan sections
 * @param {Object} props - Component props
 * @param {string} props.title - Section title
 * @param {Array} props.loans - Array of loan objects
 * @param {boolean} [props.isUnderReview] - Whether loans are under review
 * @param {string} [props.icon] - Icon name for the section header
 */
const LoansSection = ({
  title,
  loans = [],
  isUnderReview = false,
  icon = "wallet",
}) => {
  return (
    <View style={styles.sectionContainer}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{title}</Text>
        <Ionicons name={icon} size={20} color="black" marginTop={10} />
      </View>
      <View style={styles.loansCard}>
        {loans.map((loan, index) => (
          <LoanItemCard
            key={loan.id || index}
            loan={loan}
            isUnderReview={isUnderReview}
            showSeparator={index < loans.length - 1}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  sectionContainer: {
    marginHorizontal: scaleWidth(16),
    marginBottom: scaleHeight(20),
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: scaleWidth(4),
    marginBottom: scaleHeight(5),
  },
  sectionTitle: {
    fontSize: scaleFont(14),
    fontWeight: "700",
    color: "black",
    marginLeft: scaleWidth(10),
    marginTop: scaleHeight(10),
  },
  loansCard: {
    backgroundColor: "white",
    borderRadius: scaleRadius(8),
    padding: scaleWidth(18),
    paddingBottom: scaleHeight(0),
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 4,
  },
});

export default LoansSection;
