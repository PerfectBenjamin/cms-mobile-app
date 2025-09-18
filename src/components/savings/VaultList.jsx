/**
 * VaultList Component
 * Displays a list of savings vaults
 */

import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { scaleWidth, scaleHeight, scaleFont } from "../../utils/responsive";

/**
 * VaultList component for displaying savings vaults
 * @param {Object} props - Component props
 * @param {Array} props.vaults - Array of vault objects
 * @param {function} props.onVaultPress - Callback when vault is pressed
 */
const VaultList = ({ vaults, onVaultPress }) => {
  /**
   * Format currency amount
   * @param {number} amount - Amount to format
   * @returns {string} Formatted currency string
   */
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      minimumFractionDigits: 2,
    }).format(amount);
  };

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

  /**
   * Render individual vault item
   * @param {Object} vault - Vault data object
   * @param {number} index - Index of the vault
   * @returns {JSX.Element} Rendered vault item
   */
  const renderVaultItem = (vault, index) => (
    <TouchableOpacity
      key={vault.id}
      style={styles.vaultItem}
      onPress={() => onVaultPress(vault.id)}
      activeOpacity={0.7}
    >
      {/* Left side - Icon and name */}
      <View style={styles.vaultLeft}>
        <View style={[styles.vaultIcon, { backgroundColor: vault.color }]}>
          <Ionicons
            name={getIconName(vault.icon)}
            size={scaleFont(20)}
            color="white"
          />
        </View>
        <Text style={styles.vaultName}>{vault.name}</Text>
      </View>

      {/* Right side - Amount and arrow */}
      <View style={styles.vaultRight}>
        <Text style={styles.vaultAmount}>{formatCurrency(vault.amount)}</Text>
        <View style={styles.vaultArrowContainer}>
          <Ionicons
            name="chevron-forward"
            size={scaleFont(16)}
            color="#4CAF50"
          />
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Section header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <MaterialIcons name="savings" size={scaleFont(16)} color="#4CAF50" />
          <Text style={styles.headerTitle}>Your Vaults</Text>
        </View>
      </View>

      {/* Vaults list */}
      <View style={styles.vaultsList}>{vaults.map(renderVaultItem)}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: scaleWidth(16),
    marginBottom: scaleHeight(20),
  },
  header: {
    marginBottom: scaleHeight(16),
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: scaleFont(16),
    fontWeight: "600",
    color: "#1C1C1C",
    marginLeft: scaleWidth(8),
  },
  vaultsList: {
    backgroundColor: "white",
    borderRadius: scaleWidth(12),
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  vaultItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: scaleWidth(20),
    paddingVertical: scaleHeight(16),
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  vaultLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  vaultIcon: {
    width: scaleWidth(40),
    height: scaleWidth(40),
    borderRadius: scaleWidth(8),
    justifyContent: "center",
    alignItems: "center",
    marginRight: scaleWidth(12),
  },
  vaultName: {
    fontSize: scaleFont(16),
    fontWeight: "500",
    color: "#1C1C1C",
    flex: 1,
  },
  vaultRight: {
    flexDirection: "row",
    alignItems: "center",
  },
  vaultAmount: {
    fontSize: scaleFont(16),
    fontWeight: "600",
    color: "#1C1C1C",
    marginRight: scaleWidth(8),
  },
  vaultArrowContainer: {
    width: scaleWidth(24),
    height: scaleWidth(24),
    justifyContent: "center",
    alignItems: "center",
  },
});

export default VaultList;
