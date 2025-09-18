/**
 * Home Screen - Main Dashboard
 * This is the main entry point of the application, displaying the user's financial overview
 */

import React, { useCallback, useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
  StatusBar as RNStatusBar,
  Image,
  BackHandler,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter, useFocusEffect } from "expo-router";

// Import components
import BottomNavigation from "../components/common/BottomNavigation";
import BalanceCard from "../components/cards/BalanceCard";
import LoanProgressCard from "../components/cards/LoanProgressCard";
import TransactionCard from "../components/cards/TransactionCard";
import ActionButtons from "../components/common/ActionButtons";
import DepositScreen from "./DepositScreen";
import WithdrawalScreen from "./WithdrawalScreen";
import NotificationsScreen from "./NotificationsScreen";
import ScreenSlideAnimation from "../components/animations/ScreenSlideAnimation";

// Import utilities and constants
import { scaleWidth, scaleHeight, scaleFont } from "../utils/responsive";
import { useBalanceVisibility } from "../contexts/BalanceVisibilityContext";
import { useNavigation } from "../contexts/NavigationContext";
import { useBottomNavigation } from "../contexts/BottomNavigationContext";

// Mock data - In a real app, this would come from an API or state management
const MOCK_USER = {
  id: "1",
  name: "Perfect",
  profileInitial: "P",
  balance: 130000.45,
};

const MOCK_LOAN = {
  id: "1",
  title: "Good Job!",
  description: "You've repaid 60% of your cooperative loan! Almost there! 🔥",
  progress: 60,
  totalAmount: 100000,
  paidAmount: 60000,
  remainingAmount: 40000,
};

const MOCK_TRANSACTIONS = [
  {
    id: "1",
    title: "Savings Contribution",
    amount: 40000,
    date: "2019-09-12",
    type: "contribution",
    icon: "savings",
  },
  {
    id: "2",
    title: "Loan Repayment",
    amount: 24000,
    date: "2019-09-12",
    type: "loan",
    icon: "briefcase-outline",
  },
  {
    id: "3",
    title: "Cooperative Deposit",
    amount: 40000,
    date: "2019-09-10",
    type: "deposit",
    icon: "card-outline",
  },
];

/**
 * Main HomeScreen component
 * Displays the main dashboard with user balance, loan progress, and recent transactions
 */

export default function HomeScreen() {
  // State management
  const { isBalanceVisible, toggleBalanceVisibility } = useBalanceVisibility();
  const { handleTabPress } = useNavigation();
  const { hideBottomNavigation, showBottomNavigation } = useBottomNavigation();
  const router = useRouter();
  const [showDepositScreen, setShowDepositScreen] = useState(false);
  const [showWithdrawalScreen, setShowWithdrawalScreen] = useState(false);
  const [showNotificationsScreen, setShowNotificationsScreen] = useState(false);

  // Hide/show bottom navigation based on modal screens
  useEffect(() => {
    if (showDepositScreen || showWithdrawalScreen || showNotificationsScreen) {
      hideBottomNavigation();
    } else {
      showBottomNavigation();
    }
  }, [
    showDepositScreen,
    showWithdrawalScreen,
    showNotificationsScreen,
    hideBottomNavigation,
    showBottomNavigation,
  ]);

  // Disable back button on this screen (only when modal screens are not shown)
  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        // If any modal screen is shown, allow back button to work
        if (
          showDepositScreen ||
          showWithdrawalScreen ||
          showNotificationsScreen
        ) {
          return false; // Allow default back behavior
        }
        // Otherwise, prevent back button
        return true;
      };

      const subscription = BackHandler.addEventListener(
        "hardwareBackPress",
        onBackPress
      );

      return () => subscription?.remove();
    }, [showDepositScreen, showWithdrawalScreen, showNotificationsScreen])
  );

  /**
   * Handle tab selection
   * @param {string} tabName - Name of the tab to activate
   */
  const handleTabPressInternal = useCallback(
    (tabName) => {
      handleTabPress(tabName, router);
    },
    [handleTabPress, router]
  );

  /**
   * Handle action button press
   * @param {string} actionId - ID of the action button pressed
   */
  const handleActionPress = useCallback((actionId) => {
    console.log(`Action pressed: ${actionId}`);

    switch (actionId) {
      case "deposit":
        setShowDepositScreen(true);
        break;
      case "withdraw":
        setShowWithdrawalScreen(true);
        break;
      case "contributions":
        // TODO: Navigate to contributions screen
        console.log("Navigate to contributions screen");
        break;
      case "request":
        // TODO: Navigate to request screen
        console.log("Navigate to request screen");
        break;
      case "options":
        // TODO: Navigate to options screen
        console.log("Navigate to options screen");
        break;
      default:
        console.log(`Unknown action: ${actionId}`);
    }
  }, []);

  /**
   * Handle balance visibility toggle
   */
  const handleToggleBalanceVisibility = useCallback(() => {
    toggleBalanceVisibility();
  }, [toggleBalanceVisibility]);

  /**
   * Handle see all transactions press
   */
  const handleSeeAllTransactions = useCallback(() => {
    console.log("See all transactions pressed");
    // TODO: Navigate to transactions screen
  }, []);

  /**
   * Handle repay loan press
   */
  const handleRepayLoan = useCallback(() => {
    console.log("Repay loan pressed");
    // TODO: Navigate to loan repayment screen
  }, []);

  /**
   * Handle deposit page back press
   */
  const handleDepositBack = useCallback(() => {
    setShowDepositScreen(false);
  }, []);

  /**
   * Handle deposit page next press
   */
  const handleDepositNext = useCallback((amount) => {
    console.log("Deposit next pressed with amount:", amount);
    // TODO: Navigate to next step in deposit flow
    setShowDepositScreen(false);
  }, []);

  /**
   * Handle withdrawal page back press
   */
  const handleWithdrawalBack = useCallback(() => {
    setShowWithdrawalScreen(false);
  }, []);

  /**
   * Handle withdrawal page next press
   */
  const handleWithdrawalNext = useCallback((amount) => {
    console.log("Withdrawal next pressed with amount:", amount);
    // TODO: Navigate to next step in withdrawal flow
    setShowWithdrawalScreen(false);
  }, []);

  /**
   * Handle notifications screen back press
   */
  const handleNotificationsBack = useCallback(() => {
    setShowNotificationsScreen(false);
  }, []);

  // No need to initialize tab state as it's managed by context

  // If deposit screen is shown, render only the deposit component with slide animation
  if (showDepositScreen) {
    return (
      <ScreenSlideAnimation type="modal" direction="right" isVisible={true}>
        <DepositScreen onBack={handleDepositBack} onNext={handleDepositNext} />
      </ScreenSlideAnimation>
    );
  }

  // If withdrawal screen is shown, render only the withdrawal component with slide animation
  if (showWithdrawalScreen) {
    return (
      <ScreenSlideAnimation type="modal" direction="right" isVisible={true}>
        <WithdrawalScreen
          onBack={handleWithdrawalBack}
          onNext={handleWithdrawalNext}
        />
      </ScreenSlideAnimation>
    );
  }

  // If notifications screen is shown, render only the notifications component with slide animation
  if (showNotificationsScreen) {
    return (
      <ScreenSlideAnimation type="modal" direction="right" isVisible={true}>
        <NotificationsScreen onBack={handleNotificationsBack} />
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
        {/* Header section with profile and notifications */}
        <View style={styles.header}>
          <View style={styles.profileSection}>
            <Image
              source={{
                uri: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face",
              }}
              style={styles.profileImage}
            />
            <View style={styles.greetingSection}>
              <Text style={styles.greeting}>Hi, {MOCK_USER.name}</Text>
              <Text style={styles.welcomeText}>Welcome Back</Text>
            </View>
          </View>

          {/* Header action buttons */}
          <View style={styles.headerIcons}>
            <TouchableOpacity style={styles.iconButton} activeOpacity={0.7}>
              <Ionicons name="help-circle-outline" size={20} color="#1C1C1C" />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.iconButton}
              activeOpacity={0.7}
              onPress={() => setShowNotificationsScreen(true)}
            >
              <Ionicons
                name="notifications-outline"
                size={20}
                color="#1C1C1C"
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Balance card */}
        <BalanceCard
          balance={MOCK_USER.balance}
          onToggleVisibility={handleToggleBalanceVisibility}
          isVisible={isBalanceVisible}
        />

        {/* Loan progress card */}
        <LoanProgressCard loan={MOCK_LOAN} onRepayPress={handleRepayLoan} />

        {/* Action buttons grid */}
        <ActionButtons onActionPress={handleActionPress} />

        {/* Recent transactions card */}
        <TransactionCard
          transactions={MOCK_TRANSACTIONS}
          onSeeAllPress={handleSeeAllTransactions}
        />
      </ScrollView>

      {/* Bottom navigation is now handled by TabNavigator */}
    </SafeAreaView>
  );
}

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
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: scaleWidth(16),
    paddingTop: scaleHeight(8),
    paddingBottom: scaleHeight(20),
  },
  profileSection: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  profileImage: {
    width: scaleWidth(48),
    height: scaleWidth(48),
    borderRadius: scaleWidth(24),
    marginRight: scaleWidth(12),
  },
  greetingSection: {
    flexDirection: "column",
    flex: 1,
  },
  greeting: {
    fontSize: scaleFont(16),
    fontWeight: "700",
    color: "#1C1C1C",
    lineHeight: scaleFont(22),
  },
  welcomeText: {
    fontSize: scaleFont(12),
    color: "#AFAFAF",
    fontWeight: "500",
    lineHeight: scaleFont(16),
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
