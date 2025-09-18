import React, { useCallback, useState, useEffect } from "react";
import {
  StyleSheet,
  ScrollView,
  Platform,
  StatusBar as RNStatusBar,
  BackHandler,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter, useFocusEffect } from "expo-router";
// BottomNavigation is now handled by TabNavigator
import SavingsHeader from "../components/savings/SavingsHeader";
import SavingsBalanceCard from "../components/savings/SavingsBalanceCard";
import SavingsLimitsCard from "../components/savings/SavingsLimitsCard";
import SavingsActionButtons from "../components/savings/SavingsActionButtons";
import SavingsSection from "../components/savings/SavingsSection";
import AddVaultsScreen from "./AddVaultsScreen";
import CreateGoalScreen from "./CreateGoalScreen";
import ScreenSlideAnimation from "../components/animations/ScreenSlideAnimation";
import { scaleHeight } from "../utils/responsive";
import { useBalanceVisibility } from "../contexts/BalanceVisibilityContext";
import { useNavigation } from "../contexts/NavigationContext";
import { useBottomNavigation } from "../contexts/BottomNavigationContext";

const SavingsPage = () => {
  const router = useRouter();
  const { isBalanceVisible, toggleBalanceVisibility } = useBalanceVisibility();
  const { handleTabPress } = useNavigation();
  const { hideBottomNavigation, showBottomNavigation } = useBottomNavigation();
  const [showAddVaults, setShowAddVaults] = useState(false);
  const [showCreateGoal, setShowCreateGoal] = useState(false);

  // Hide/show bottom navigation based on modal screens
  useEffect(() => {
    if (showAddVaults || showCreateGoal) {
      hideBottomNavigation();
    } else {
      showBottomNavigation();
    }
  }, [
    showAddVaults,
    showCreateGoal,
    hideBottomNavigation,
    showBottomNavigation,
  ]);

  // Disable back button on this screen
  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        // Return true to prevent default back behavior
        return true;
      };

      const subscription = BackHandler.addEventListener(
        "hardwareBackPress",
        onBackPress
      );

      return () => subscription?.remove();
    }, [])
  );

  // Mock data for savings
  const activeVaults = [
    {
      id: 1,
      name: "Car Savings",
      amount: "₦40,000.00",
      status: "Active",
      icon: "building",
      color: "#4CAF50",
    },
    {
      id: 2,
      name: "Personal",
      amount: "₦40,000.00",
      status: "Active",
      icon: "lock-closed",
      color: "#4CAF50",
    },
    {
      id: 3,
      name: "Emergency Fund",
      amount: "₦25,000.00",
      status: "Active",
      icon: "medical",
      color: "#4CAF50",
    },
  ];

  const handleTabPressInternal = (tabKey) => {
    handleTabPress(tabKey, router);
  };

  const handleHelpPress = () => {
    console.log("Help pressed");
  };

  const handleNotificationPress = () => {
    console.log("Notification pressed");
  };

  const handleToggleBalanceVisibility = () => {
    toggleBalanceVisibility();
  };

  const handleArrowPress = () => {
    console.log("Arrow pressed");
  };

  const handleAddVaultPress = () => {
    setShowAddVaults(true);
  };

  const handleBackFromAddVaults = () => {
    setShowAddVaults(false);
  };

  const handleCreateGoalPress = () => {
    setShowCreateGoal(true);
  };

  const handleBackFromCreateGoal = () => {
    setShowCreateGoal(false);
  };

  const handleCreateGoalNext = (goalAmount) => {
    console.log("Goal created with amount:", goalAmount);
    // Here you would typically save the goal to your state management or API
    setShowCreateGoal(false);
  };

  // Show AddVaultsScreen if user wants to add vaults with slide animation
  if (showAddVaults) {
    return (
      <ScreenSlideAnimation type="modal" direction="right" isVisible={true}>
        <AddVaultsScreen onBackPress={handleBackFromAddVaults} />
      </ScreenSlideAnimation>
    );
  }

  // Show CreateGoalScreen if user wants to create a goal with slide animation
  if (showCreateGoal) {
    return (
      <ScreenSlideAnimation type="modal" direction="right" isVisible={true}>
        <CreateGoalScreen
          onBack={handleBackFromCreateGoal}
          onNext={handleCreateGoalNext}
        />
      </ScreenSlideAnimation>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Status bar configuration */}
      <RNStatusBar barStyle="dark-content" backgroundColor="transparent" />
      <StatusBar
        style="dark"
        backgroundColor="transparent"
        translucent={false}
      />

      {/* Main scrollable content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header section */}
        <SavingsHeader
          title="Savings"
          onHelpPress={handleHelpPress}
          onNotificationPress={handleNotificationPress}
        />

        {/* Savings balance card */}
        <SavingsBalanceCard
          balance="₦150,000.45"
          label="Savings Balance"
          onToggleVisibility={handleToggleBalanceVisibility}
          isVisible={isBalanceVisible}
        />

        {/* Savings goal section */}
        <SavingsLimitsCard
          title="Savings Goal #1"
          amount="₦110,000"
          spentAmount="Spent ₦55,000.00"
          progress={50}
          onArrowPress={handleArrowPress}
        />

        {/* Action buttons */}
        <SavingsActionButtons
          onAddVaultPress={handleAddVaultPress}
          onCreateGoalPress={handleCreateGoalPress}
        />

        {/* Active vaults section */}
        <SavingsSection
          title="Your Vaults"
          vaults={activeVaults}
          isUnderReview={false}
          icon="savings"
        />
      </ScrollView>

      {/* Bottom navigation is now handled by TabNavigator */}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: scaleHeight(100), // Space for bottom navigation
    paddingTop: Platform.OS === "ios" ? scaleHeight(10) : scaleHeight(5),
  },
});

export default SavingsPage;
