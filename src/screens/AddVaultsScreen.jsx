/**
 * AddVaultsScreen Component
 * Screen for displaying different savings options that users can add
 */

import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import ConfirmVaultScreen from "./ConfirmVaultScreen";
import {
  scaleWidth,
  scaleHeight,
  scaleFont,
  scaleRadius,
} from "../utils/responsive";

/**
 * SavingsOptionCard component for displaying individual savings options
 * @param {Object} props - Component props
 * @param {string} props.title - Option title
 * @param {string} props.description - Option description
 * @param {string} props.iconName - Ionicons name for the icon
 * @param {function} [props.onPress] - Callback when card is pressed
 */
const SavingsOptionCard = ({ title, description, iconName, onPress }) => {
  return (
    <TouchableOpacity
      style={styles.optionCard}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.cardContent}>
        <View style={styles.textContainer}>
          <View style={styles.titleRow}>
            <Ionicons name={iconName} size={20} color="rgba(0, 0, 0, 0.8)" />
            <Text style={styles.optionTitle}>{title}</Text>
          </View>
          <Text style={styles.optionDescription}>{description}</Text>
        </View>
      </View>
      <View style={styles.waveDecoration} />
    </TouchableOpacity>
  );
};

/**
 * AddVaultsScreen component for displaying savings options
 * @param {function} [props.onBackPress] - Callback when back button is pressed
 */
const AddVaultsScreen = ({ onBackPress: externalOnBackPress }) => {
  const router = useRouter();
  const [selectedOption, setSelectedOption] = useState(null);

  const savingsOptions = [
    {
      id: "regular-savings",
      title: "Regular Savings",
      description: "Save anytime, withdraw anytime.",
      iconName: "business",
    },
    {
      id: "fixed-savings",
      title: "Fixed Savings",
      description: "Lock funds for a set time and earn higher interest.",
      iconName: "lock-closed",
    },
    {
      id: "emergency-fund",
      title: "Emergency Fund",
      description: "Set aside money for unexpected situations.",
      iconName: "warning",
    },
    {
      id: "autosave",
      title: "AutoSave",
      description: "Schedule automatic deposits into your savings.",
      iconName: "hourglass",
    },
  ];

  const handleBackPress = () => {
    if (selectedOption) {
      setSelectedOption(null);
    } else {
      if (externalOnBackPress) {
        externalOnBackPress();
      } else {
        router.back();
      }
    }
  };

  const handleOptionPress = (option) => {
    console.log("Selected option:", option);
    setSelectedOption(option);
  };

  const handleCreatePress = (vaultData) => {
    console.log("Creating vault:", vaultData);
    // Here you would typically save the vault data
    // For now, just go back to the savings page
    if (externalOnBackPress) {
      externalOnBackPress();
    } else {
      router.back();
    }
  };

  // Show confirmation screen if option is selected
  if (selectedOption) {
    return (
      <ConfirmVaultScreen
        vaultOption={selectedOption}
        onBackPress={handleBackPress}
        onCancelPress={handleBackPress}
        onCreatePress={handleCreatePress}
      />
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="white" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={handleBackPress}
          activeOpacity={0.7}
        >
          <Ionicons name="chevron-back" size={20} color="#1C1C1C" />
        </TouchableOpacity>
        <Text style={styles.pageTitle}>Savings</Text>
      </View>

      {/* Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.optionsContainer}>
          {savingsOptions.map((option) => (
            <SavingsOptionCard
              key={option.id}
              title={option.title}
              description={option.description}
              iconName={option.iconName}
              onPress={() => handleOptionPress(option)}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: scaleWidth(16),
    paddingVertical: scaleHeight(16),
    position: "relative",
    backgroundColor: "white",
    paddingTop: Platform.OS === "ios" ? scaleHeight(8) : scaleHeight(16),
  },
  backButton: {
    position: "absolute",
    left: scaleWidth(16),
    width: scaleWidth(22),
    height: scaleWidth(22),
    justifyContent: "center",
    alignItems: "center",
  },
  pageTitle: {
    color: "rgba(28, 28, 28, 1)",
    fontSize: scaleFont(16),
    fontWeight: "700",
    lineHeight: scaleFont(22),
    fontFamily: "Inter",
    textAlign: "center",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: scaleWidth(16),
    paddingTop: scaleHeight(16),
    paddingBottom: scaleHeight(20),
  },
  optionsContainer: {
    gap: scaleHeight(16),
  },
  optionCard: {
    backgroundColor: "white",
    borderRadius: scaleRadius(17.44),
    padding: scaleWidth(16),
    position: "relative",
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  cardContent: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  textContainer: {
    flex: 1,
    gap: scaleHeight(8),
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: scaleWidth(8),
  },
  optionTitle: {
    fontSize: scaleFont(14),
    fontWeight: "700",
    color: "black",
    lineHeight: scaleFont(18),
    fontFamily: "Inter",
  },
  optionDescription: {
    fontSize: scaleFont(12),
    fontWeight: "400",
    color: "rgba(0, 0, 0, 0.7)",
    lineHeight: scaleFont(15),
    fontFamily: "Inter",
  },
  waveDecoration: {
    position: "absolute",
    bottom: scaleHeight(-5),
    right: scaleWidth(-5),
    width: scaleWidth(80),
    height: scaleHeight(40),
    opacity: 0.15,
  },
});

export default AddVaultsScreen;
