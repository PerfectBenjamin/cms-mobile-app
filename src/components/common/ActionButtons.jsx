/**
 * ActionButtons Component
 * Displays a grid of action buttons for quick access to main features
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

/**
 * ActionButtons component for displaying quick action buttons
 * @param {Object} props - Component props
 * @param {function} [props.onActionPress] - Callback when action button is pressed
 */
const ActionButtons = ({ onActionPress }) => {
  /**
   * Action button configuration
   */
  const actionButtons = [
    {
      id: "deposit",
      icon: "arrow-up",
      label: "Deposit",
      iconFamily: "Ionicons",
    },
    {
      id: "withdraw",
      icon: "arrow-down",
      label: "Withdraw",
      iconFamily: "Ionicons",
    },
    {
      id: "contributions",
      icon: "savings",
      label: "Contributions",
      iconFamily: "MaterialIcons",
    },
    {
      id: "request",
      icon: "card-outline",
      label: "Request",
      iconFamily: "Ionicons",
    },
    {
      id: "options",
      icon: "ellipsis-horizontal",
      label: "Options",
      iconFamily: "Ionicons",
    },
  ];

  /**
   * Handle action button press
   * @param {string} actionId - ID of the pressed action
   */
  const handleActionPress = (actionId) => {
    if (onActionPress) {
      onActionPress(actionId);
    }
  };

  /**
   * Render action button icon
   * @param {Object} button - Button configuration
   * @returns {JSX.Element} Rendered icon
   */
  const renderIcon = (button) => {
    const iconProps = {
      name: button.icon,
      size: scaleFont(20),
      color: "#1C1C1C",
    };

    if (button.iconFamily === "MaterialIcons") {
      return <MaterialIcons {...iconProps} size={scaleFont(18)} />;
    }
    return <Ionicons {...iconProps} />;
  };

  return (
    <View style={styles.container}>
      {actionButtons.map((button) => (
        <TouchableOpacity
          key={button.id}
          style={styles.actionButton}
          onPress={() => handleActionPress(button.id)}
          activeOpacity={0.7}
        >
          {/* Icon container */}
          <View style={styles.iconContainer}>{renderIcon(button)}</View>

          {/* Button label */}
          <Text style={styles.buttonLabel}>{button.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: scaleWidth(18),
    marginBottom: scaleHeight(30),
    flexWrap: "wrap",
  },
  actionButton: {
    alignItems: "center",
    flex: 1,
    minWidth: scaleWidth(60),
    marginBottom: scaleHeight(10),
  },
  iconContainer: {
    width: scaleWidth(48),
    height: scaleWidth(48),
    borderRadius: scaleRadius(16),
    backgroundColor: "#EEF0F2",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: scaleHeight(9),
  },
  buttonLabel: {
    fontSize: scaleFont(10),
    color: "#121212",
    textAlign: "center",
    fontWeight: "400",
  },
});

export default ActionButtons;
