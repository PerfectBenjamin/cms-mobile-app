/**
 * LoanProgressCard Component
 * Displays loan progress information with circular progress indicator
 */

import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import {
  scaleWidth,
  scaleHeight,
  scaleFont,
  scaleRadius,
} from "../../utils/responsive";
// Removed unused imports
import CircularProgress from "../common/CircularProgress";

/**
 * LoanProgressCard component for displaying loan progress information
 * @param {Object} props - Component props
 * @param {Object} props.loan - Loan data object
 * @param {function} [props.onRepayPress] - Callback when repay button is pressed
 */
const LoanProgressCard = ({ loan, onRepayPress }) => {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {/* Text content section */}
        <View style={styles.textSection}>
          <Text style={styles.title}>{loan.title}</Text>
          <Text style={styles.description}>{loan.description}</Text>

          {/* Repay button */}
          <TouchableOpacity
            style={styles.repayButton}
            onPress={onRepayPress}
            activeOpacity={0.8}
          >
            <Text style={styles.repayButtonText}>Repay Now</Text>
          </TouchableOpacity>
        </View>

        {/* Progress section */}
        <View style={styles.progressSection}>
          <CircularProgress
            progress={loan.progress}
            size={103.6}
            strokeWidth={6}
            progressColor="#031A6E"
            backgroundColor="#1a1a1a"
            textColor="white"
            showPercentage={true}
            label="Paid"
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#121212",
    borderRadius: scaleRadius(17.44),
    marginHorizontal: scaleWidth(18),
    marginBottom: scaleHeight(20),
    padding: scaleWidth(20.5),
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 4,
    minHeight: scaleHeight(143.6),
  },
  content: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    flex: 1,
  },
  textSection: {
    flex: 1,
    marginRight: scaleWidth(20),
  },
  title: {
    fontSize: scaleFont(21.14),
    fontWeight: "700",
    color: "white",
    marginBottom: scaleHeight(8.2),
  },
  description: {
    fontSize: scaleFont(10.26),
    color: "white",
    marginBottom: scaleHeight(20.51),
    lineHeight: scaleFont(16),
    flexWrap: "wrap",
  },
  repayButton: {
    backgroundColor: "#031A6E",
    paddingHorizontal: scaleWidth(20),
    paddingVertical: scaleHeight(10),
    borderRadius: scaleRadius(20),
    alignSelf: "flex-start",
  },
  repayButtonText: {
    color: "white",
    fontWeight: "700",
    fontSize: scaleFont(11.62),
  },
  progressSection: {
    alignItems: "center",
  },
});

export default LoanProgressCard;
