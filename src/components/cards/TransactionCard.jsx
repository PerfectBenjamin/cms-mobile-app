/**
 * TransactionCard Component
 * Displays a list of recent transactions
 */

import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import {
  scaleWidth,
  scaleHeight,
  scaleFont,
  scaleRadius,
} from "../../utils/responsive";
// Removed unused imports
import { formatCurrency, formatDate } from "../../utils/formatters";

/**
 * TransactionCard component for displaying recent transactions
 * @param {Object} props - Component props
 * @param {Array} props.transactions - Array of transaction objects
 * @param {function} [props.onSeeAllPress] - Callback when see all button is pressed
 */
const TransactionCard = ({ transactions, onSeeAllPress }) => {
  /**
   * Render individual transaction item
   * @param {Object} transaction - Transaction data
   * @param {number} index - Item index
   * @returns {JSX.Element} Rendered transaction item
   */
  const renderTransactionItem = (transaction, index) => {
    const isLast = index === transactions.length - 1;

    return (
      <View key={transaction.id}>
        <View style={styles.transactionItem}>
          {/* Transaction icon */}
          <View style={styles.transactionIcon}>
            {transaction.icon === "savings" ? (
              <MaterialIcons
                name={transaction.icon}
                size={scaleFont(16)}
                color="#031A6E"
              />
            ) : (
              <Ionicons
                name={transaction.icon}
                size={scaleFont(16)}
                color="#031A6E"
              />
            )}
          </View>

          {/* Transaction details */}
          <View style={styles.transactionDetails}>
            <Text style={styles.transactionTitle}>{transaction.title}</Text>
          </View>

          {/* Transaction amount section */}
          <View style={styles.transactionAmountSection}>
            <Text
              style={[
                styles.transactionAmount,
                {
                  color:
                    transaction.type === "deposit" ||
                    transaction.type === "contribution"
                      ? "#34AA44"
                      : "#E6492D",
                },
              ]}
            >
              {transaction.type === "deposit" ||
              transaction.type === "contribution"
                ? `+${formatCurrency(transaction.amount)}`
                : `-${formatCurrency(transaction.amount)}`}
            </Text>
            <Text style={styles.transactionDate}>
              {formatDate(transaction.date, "short")}
            </Text>
          </View>
        </View>

        {/* Divider line (except for last item) */}
        {!isLast && <View style={styles.separator} />}
      </View>
    );
  };

  return (
    <View>
      {/* Header */}
      <View style={styles.transactionsHeader}>
        <Text style={styles.transactionsTitle}>Recent Transactions</Text>
        <TouchableOpacity onPress={onSeeAllPress} activeOpacity={0.7}>
          <Text style={styles.seeAllText}>See all</Text>
        </TouchableOpacity>
      </View>

      {/* Transactions list */}
      <View style={styles.transactionsSection}>
        {transactions
          .slice(0, 3)
          .map((transaction, index) =>
            renderTransactionItem(transaction, index)
          )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  transactionsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: scaleWidth(16),
    marginBottom: scaleHeight(12),
  },
  transactionsTitle: {
    fontSize: scaleFont(14),
    fontWeight: "700",
    color: "#000",
    marginLeft: scaleWidth(10),
  },
  seeAllText: {
    color: "#031A6E",
    fontSize: scaleFont(14),
    fontWeight: "400",
    marginRight: scaleWidth(10),
  },
  transactionsSection: {
    backgroundColor: "white",
    marginHorizontal: scaleWidth(16),
    padding: scaleWidth(18),
    borderRadius: scaleRadius(8),
    marginBottom: scaleHeight(20),
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 4,
  },
  transactionItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: scaleHeight(15),
    minHeight: scaleHeight(50),
  },
  transactionIcon: {
    width: scaleWidth(40),
    height: scaleWidth(40),
    borderRadius: scaleRadius(8),
    backgroundColor: "rgba(3, 26, 110, 0.1)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: scaleWidth(15),
  },
  transactionDetails: {
    flex: 1,
  },
  transactionTitle: {
    fontSize: scaleFont(14),
    fontWeight: "700",
    color: "#222222",
  },
  transactionAmountSection: {
    alignItems: "flex-end",
  },
  transactionAmount: {
    fontSize: scaleFont(14),
    fontWeight: "700",
    marginBottom: scaleHeight(2),
  },
  transactionDate: {
    fontSize: scaleFont(12),
    color: "rgba(34,34,34,0.4)",
    fontWeight: "400",
  },
  separator: {
    height: 1,
    backgroundColor: "#EFEFEF",
    opacity: 0.6,
    marginVertical: scaleHeight(5),
  },
});

export default TransactionCard;
