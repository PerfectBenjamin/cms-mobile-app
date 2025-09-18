/**
 * SavingsHeader Component
 * Header section for the savings page with title and action buttons
 */

import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { scaleWidth, scaleHeight, scaleFont } from "../../utils/responsive";

/**
 * SavingsHeader component for displaying page title and action buttons
 * @param {Object} props - Component props
 * @param {string} props.title - Page title
 * @param {function} [props.onHelpPress] - Callback when help button is pressed
 * @param {function} [props.onNotificationPress] - Callback when notification button is pressed
 */
const SavingsHeader = ({
  title = "Savings",
  onHelpPress,
  onNotificationPress,
}) => {
  return (
    <View style={styles.header}>
      <View style={styles.headerLeft}>
        <Text style={styles.pageTitle}>{title}</Text>
      </View>

      {/* Header action buttons */}
      <View style={styles.headerIcons}>
        <TouchableOpacity
          style={styles.iconButton}
          activeOpacity={0.7}
          onPress={onHelpPress}
        >
          <Ionicons name="help-circle-outline" size={20} color="#1C1C1C" />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.iconButton}
          activeOpacity={0.7}
          onPress={onNotificationPress}
        >
          <Ionicons name="notifications-outline" size={20} color="#1C1C1C" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: scaleWidth(16),
    paddingTop: scaleHeight(8),
    paddingBottom: scaleHeight(20),
  },
  headerLeft: {
    flex: 1,
  },
  pageTitle: {
    fontSize: scaleFont(21.14),
    fontWeight: "700",
    color: "#1C1C1C",
    lineHeight: scaleFont(22),
    marginLeft: scaleWidth(10),
  },
  headerIcons: {
    flexDirection: "row",
    gap: scaleWidth(10),
  },
  iconButton: {
    width: scaleWidth(39),
    height: scaleWidth(39),
    borderRadius: scaleWidth(19.5),
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 4,
  },
});

export default SavingsHeader;
