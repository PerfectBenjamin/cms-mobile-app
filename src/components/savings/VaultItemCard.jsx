/**
 * VaultItemCard Component
 * Individual vault item card for displaying vault information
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
 * VaultItemCard component for displaying individual vault information
 * @param {Object} props - Component props
 * @param {Object} props.vault - Vault data object
 * @param {string} props.vault.id - Vault ID
 * @param {string} props.vault.name - Vault name
 * @param {string} props.vault.amount - Vault amount
 * @param {string} props.vault.status - Vault status
 * @param {string} props.vault.icon - Icon name
 * @param {string} props.vault.color - Vault color
 * @param {boolean} [props.isUnderReview] - Whether the vault is under review
 * @param {boolean} [props.showSeparator] - Whether to show separator line
 */
const VaultItemCard = ({
  vault,
  isUnderReview = false,
  showSeparator = true,
}) => {
  /**
   * Get icon name based on vault icon type
   * @param {string} iconType - Icon type from vault data
   * @returns {string} Ionicons name
   */
  const getIconName = (iconType) => {
    const iconMap = {
      building: "business",
      "lock-closed": "lock-closed",
      home: "home",
      car: "car",
      school: "school",
      medical: "medical",
      vacation: "airplane",
    };
    return iconMap[iconType] || "wallet";
  };

  return (
    <View style={styles.vaultCard}>
      <View style={styles.vaultCardContent}>
        <View style={styles.vaultInfo}>
          <View style={styles.vaultTypeContainer}>
            <Ionicons
              name={getIconName(vault.icon)}
              size={16}
              color={vault.color}
            />
            <Text style={[styles.vaultType, { color: vault.color }]}>
              {vault.name}
            </Text>
          </View>
          <Text style={styles.vaultAmount}>{vault.amount}</Text>
        </View>
        <View
          style={[
            styles.vaultStatusContainer,
            { backgroundColor: `${vault.color}20` },
          ]}
        >
          <Text style={[styles.vaultStatus, { color: vault.color }]}>
            {vault.status}
          </Text>
        </View>
      </View>
      {showSeparator && <View style={styles.vaultCardSeparator} />}
    </View>
  );
};

const styles = StyleSheet.create({
  vaultCard: {
    marginBottom: scaleHeight(18),
  },
  vaultCardContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: scaleWidth(9),
  },
  vaultInfo: {
    flex: 1,
    gap: scaleHeight(9),
  },
  vaultTypeContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: scaleWidth(8),
  },
  vaultType: {
    fontSize: scaleFont(12),
    fontWeight: "400",
  },
  vaultAmount: {
    fontSize: scaleFont(14),
    fontWeight: "700",
    color: "black",
  },
  vaultStatusContainer: {
    width: scaleWidth(60),
    height: scaleHeight(50),
    borderRadius: scaleRadius(6),
    alignItems: "center",
    justifyContent: "center",
    gap: scaleHeight(2),
    padding: scaleWidth(8),
  },
  vaultStatus: {
    fontSize: scaleFont(10),
    fontWeight: "400",
  },
  vaultCardSeparator: {
    height: scaleHeight(1),
    backgroundColor: "#EFEFEF",
    opacity: 0.6,
    marginTop: scaleHeight(18),
  },
});

export default VaultItemCard;
