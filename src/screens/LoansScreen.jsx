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
import LoansHeader from "../components/loans/LoansHeader";
import ActiveLoanBalanceCard from "../components/loans/ActiveLoanBalanceCard";
import LoanLimitsCard from "../components/loans/LoanLimitsCard";
import LoanActionButtons from "../components/loans/LoanActionButtons";
import LoansSection from "../components/loans/LoansSection";
import QuickLoanScreen from "./QuickLoanScreen";
import LongLoanScreen from "./LongLoanScreen";
import { scaleHeight } from "../utils/responsive";
import { useBalanceVisibility } from "../contexts/BalanceVisibilityContext";
import { useNavigation } from "../contexts/NavigationContext";
import { useBottomNavigation } from "../contexts/BottomNavigationContext";

const LoanPage = () => {
  const router = useRouter();
  const { isBalanceVisible, toggleBalanceVisibility } = useBalanceVisibility();
  const { handleTabPress } = useNavigation();
  const { hideBottomNavigation, showBottomNavigation } = useBottomNavigation();
  const [showQuickLoanScreen, setShowQuickLoanScreen] = useState(false);
  const [showLongLoanScreen, setShowLongLoanScreen] = useState(false);

  // Hide/show bottom navigation based on modal screens
  useEffect(() => {
    if (showQuickLoanScreen || showLongLoanScreen) {
      hideBottomNavigation();
    } else {
      showBottomNavigation();
    }
  }, [
    showQuickLoanScreen,
    showLongLoanScreen,
    hideBottomNavigation,
    showBottomNavigation,
  ]);

  // Disable back button on this screen (only when loan pages are not shown)
  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        // If loan screens are shown, allow back button to work
        if (showQuickLoanScreen || showLongLoanScreen) {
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
    }, [showQuickLoanScreen, showLongLoanScreen])
  );

  // Mock data for loans
  const activeLoans = [
    {
      id: 1,
      type: "Educational",
      amount: "₦40,000.00",
      dueDate: "10th Mar",
      status: "Due",
      icon: "rocket",
    },
    {
      id: 2,
      type: "Car",
      amount: "₦100,000.00",
      dueDate: "14th Mar",
      status: "Due",
      icon: "hourglass",
    },
    {
      id: 3,
      type: "Personal",
      amount: "₦10,000.00",
      dueDate: "20th Mar",
      status: "Due",
      icon: "rocket",
    },
  ];

  const underReviewLoans = [
    {
      id: 4,
      type: "Educational",
      amount: "₦40,000.00",
      status: "Review",
      icon: "rocket",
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

  const handleQuickLoansPress = () => {
    setShowQuickLoanScreen(true);
  };

  const handleLongLoansPress = () => {
    setShowLongLoanScreen(true);
  };

  /**
   * Handle quick loan page back press
   */
  const handleQuickLoanBack = useCallback(() => {
    setShowQuickLoanScreen(false);
  }, []);

  /**
   * Handle quick loan page apply press
   */
  const handleQuickLoanApply = useCallback((loanData) => {
    console.log("Quick loan applied with:", loanData);
    // TODO: Process loan application
    setShowQuickLoanScreen(false);
  }, []);

  /**
   * Handle long loan page back press
   */
  const handleLongLoanBack = useCallback(() => {
    setShowLongLoanScreen(false);
  }, []);

  /**
   * Handle long loan page apply press
   */
  const handleLongLoanApply = useCallback((loanData) => {
    console.log("Long loan applied with:", loanData);
    // TODO: Process loan application
    setShowLongLoanScreen(false);
  }, []);

  // If quick loan screen is shown, render only the quick loan component
  if (showQuickLoanScreen) {
    return (
      <QuickLoanScreen
        onBack={handleQuickLoanBack}
        onApply={handleQuickLoanApply}
      />
    );
  }

  // If long loan screen is shown, render only the long loan component
  if (showLongLoanScreen) {
    return (
      <LongLoanScreen
        onBack={handleLongLoanBack}
        onApply={handleLongLoanApply}
      />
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
        <LoansHeader
          title="Loans"
          onHelpPress={handleHelpPress}
          onNotificationPress={handleNotificationPress}
        />

        {/* Active loan balance card */}
        <ActiveLoanBalanceCard
          balance="₦150,000.45"
          label="Active Loan Balance"
          onToggleVisibility={handleToggleBalanceVisibility}
          isVisible={isBalanceVisible}
        />

        {/* Loan limits section */}
        <LoanLimitsCard
          title="Quick Loan Limit"
          amount="₦50,000"
          spentAmount="Spent ₦23,405.00"
          progress={50}
          onArrowPress={handleArrowPress}
        />

        {/* Action buttons */}
        <LoanActionButtons
          onQuickLoansPress={handleQuickLoansPress}
          onLongLoansPress={handleLongLoansPress}
        />

        {/* Active loans section */}
        <LoansSection
          title="Active Loans"
          loans={activeLoans}
          isUnderReview={false}
          icon="wallet"
        />

        {/* Under review loans section */}
        <LoansSection
          title="Under Review Loans"
          loans={underReviewLoans}
          isUnderReview={true}
          icon="wallet"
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

export default LoanPage;
