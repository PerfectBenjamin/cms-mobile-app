/**
 * LoanItemCard Component
 * Individual loan item card for displaying loan information
 */

import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  scaleWidth,
  scaleHeight,
  scaleFont,
  scaleRadius,
} from "../../utils/responsive";

/**
 * LoanItemCard component for displaying individual loan information
 * @param {Object} props - Component props
 * @param {Object} props.loan - Loan data object
 * @param {string} props.loan.id - Loan ID
 * @param {string} props.loan.type - Loan type
 * @param {string} props.loan.amount - Loan amount
 * @param {string} props.loan.dueDate - Due date (optional)
 * @param {string} props.loan.status - Loan status
 * @param {string} props.loan.icon - Icon name
 * @param {boolean} [props.isUnderReview] - Whether the loan is under review
 * @param {boolean} [props.showSeparator] - Whether to show separator line
 */
const LoanItemCard = ({
  loan,
  isUnderReview = false,
  showSeparator = true,
}) => {
  return (
    <View style={styles.loanCard}>
      <View style={styles.loanCardContent}>
        <View style={styles.loanInfo}>
          <View style={styles.loanTypeContainer}>
            <Ionicons name={loan.icon} size={16} color="#8B1C1C" />
            <Text style={styles.loanType}>{loan.type}</Text>
          </View>
          <Text style={styles.loanAmount}>{loan.amount}</Text>
        </View>
        <View style={styles.loanStatusContainer}>
          <Text style={styles.loanStatus}>{loan.status}</Text>
          {!isUnderReview && loan.dueDate && (
            <Text style={styles.loanDueDate}>{loan.dueDate}</Text>
          )}
        </View>
      </View>
      {showSeparator && <View style={styles.loanCardSeparator} />}
    </View>
  );
};

const styles = StyleSheet.create({
  loanCard: {
    marginBottom: scaleHeight(18),
  },
  loanCardContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: scaleWidth(9),
  },
  loanInfo: {
    flex: 1,
    gap: scaleHeight(9),
  },
  loanTypeContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: scaleWidth(8),
  },
  loanType: {
    fontSize: scaleFont(12),
    color: "#8B1C1C",
    fontWeight: "400",
  },
  loanAmount: {
    fontSize: scaleFont(14),
    fontWeight: "700",
    color: "black",
  },
  loanStatusContainer: {
    backgroundColor: "#FEE8E8",
    width: scaleWidth(60),
    height: scaleHeight(50),
    borderRadius: scaleRadius(6),
    alignItems: "center",
    justifyContent: "center",
    gap: scaleHeight(2),
    padding: scaleWidth(8),
  },
  loanStatus: {
    fontSize: scaleFont(10),
    color: "black",
    fontWeight: "400",
  },
  loanDueDate: {
    fontSize: scaleFont(10),
    color: "black",
    fontWeight: "700",
  },
  loanCardSeparator: {
    height: scaleHeight(1),
    backgroundColor: "#EFEFEF",
    opacity: 0.6,
    marginTop: scaleHeight(18),
  },
});

export default LoanItemCard;
