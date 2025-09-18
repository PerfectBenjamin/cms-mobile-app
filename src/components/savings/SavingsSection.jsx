/**
 * SavingsSection Component
 * Section container for displaying lists of vaults
 */

import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import VaultItemCard from "./VaultItemCard";
import {
  scaleWidth,
  scaleHeight,
  scaleFont,
  scaleRadius,
} from "../../utils/responsive";

/**
 * SavingsSection component for displaying vault sections
 * @param {Object} props - Component props
 * @param {string} props.title - Section title
 * @param {Array} props.vaults - Array of vault objects
 * @param {boolean} [props.isUnderReview] - Whether vaults are under review
 * @param {string} [props.icon] - Icon name for the section header
 */
const SavingsSection = ({
  title,
  vaults = [],
  isUnderReview = false,
  icon = "savings",
}) => {
  return (
    <View style={styles.sectionContainer}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{title}</Text>
        <MaterialIcons name="savings" size={16} color="black" marginTop={10} />
      </View>
      <View style={styles.vaultsCard}>
        {vaults.map((vault, index) => (
          <VaultItemCard
            key={vault.id || index}
            vault={vault}
            isUnderReview={isUnderReview}
            showSeparator={index < vaults.length - 1}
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
  vaultsCard: {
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

export default SavingsSection;
