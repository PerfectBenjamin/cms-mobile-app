import React, { useState, useCallback, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Platform,
  StatusBar as RNStatusBar,
  BackHandler,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "expo-router";
import {
  scaleWidth,
  scaleHeight,
  scaleFont,
  scaleRadius,
} from "../utils/responsive";
// BottomNavigation is now handled by TabNavigator
import { useBottomNavigation } from "../contexts/BottomNavigationContext";
import ProfileSettingsScreen from "./ProfileSettingsScreen";

const ProfileScreen = () => {
  const { hideBottomNavigation, showBottomNavigation } = useBottomNavigation();
  const [showProfileSettings, setShowProfileSettings] = useState(false);

  // Hide/show bottom navigation based on modal screens
  useEffect(() => {
    if (showProfileSettings) {
      hideBottomNavigation();
    } else {
      showBottomNavigation();
    }
  }, [showProfileSettings, hideBottomNavigation, showBottomNavigation]);

  // Disable back button on this screen (only when profile settings is not shown)
  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        // If profile settings is shown, allow back button to work
        if (showProfileSettings) {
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
    }, [showProfileSettings])
  );

  const profileData = {
    name: "Perfect Benjamin",
    balance: "₦150,000.45",
    monthlyContributions: "₦35,000",
    activeLoans: "₦120,000",
    savings: "₦120,000",
  };

  const menuItems = [
    {
      id: 1,
      title: "My Profile",
      icon: "person",
      onPress: () => setShowProfileSettings(true),
    },
    {
      id: 2,
      title: "Contribution History",
      icon: "document-text",
      onPress: () => console.log("Contribution History pressed"),
    },
    {
      id: 3,
      title: "Security Settings",
      icon: "lock-closed",
      onPress: () => console.log("Security Settings pressed"),
    },
    {
      id: 4,
      title: "General Settings",
      icon: "settings",
      onPress: () => console.log("General Settings pressed"),
    },
  ];

  const renderMenuItem = (item) => (
    <TouchableOpacity
      key={item.id}
      style={styles.menuItem}
      onPress={item.onPress}
      activeOpacity={0.7}
    >
      <View style={styles.menuItemLeft}>
        <View style={styles.menuIconContainer}>
          <Ionicons name={item.icon} size={scaleFont(16)} color="#031A6E" />
        </View>
        <Text style={styles.menuItemText}>{item.title}</Text>
      </View>
      <Ionicons
        name="chevron-forward"
        size={scaleFont(16)}
        color="#1C1B1F"
        style={styles.chevronIcon}
      />
    </TouchableOpacity>
  );

  if (showProfileSettings) {
    return (
      <ProfileSettingsScreen onBack={() => setShowProfileSettings(false)} />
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
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>My Account</Text>
        </View>

        {/* Profile Section */}
        <View style={styles.profileSection}>
          <View style={styles.profileImageContainer}>
            <Image
              source={{
                uri: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face",
              }}
              style={styles.profileImage}
            />
          </View>
          <Text style={styles.profileName}>{profileData.name}</Text>
        </View>

        {/* Account Overview Card */}
        <View style={styles.accountCard}>
          <View style={styles.accountHeader}>
            <Text style={styles.accountTitle}>
              Cooperative Account Overview
            </Text>
          </View>
          <Text style={styles.accountBalance}>{profileData.balance}</Text>

          {/* Progress Bar */}
          <View style={styles.progressBarContainer}>
            <View style={styles.progressBar}>
              <View
                style={[
                  styles.progressSegment,
                  { backgroundColor: "#000000", flex: 0.35 },
                ]}
              />
              <View
                style={[
                  styles.progressSegment,
                  { backgroundColor: "#8B2020", flex: 0.4 },
                ]}
              />
              <View
                style={[
                  styles.progressSegment,
                  { backgroundColor: "#208B20", flex: 0.25 },
                ]}
              />
            </View>
          </View>

          {/* Stats */}
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <View style={styles.statLeft}>
                <View
                  style={[styles.statDot, { backgroundColor: "#000000" }]}
                />
                <Text style={styles.statLabel}>Monthly Contributions</Text>
              </View>
              <Text style={styles.statValue}>
                {profileData.monthlyContributions}
              </Text>
            </View>

            <View style={styles.statItem}>
              <View style={styles.statLeft}>
                <View
                  style={[styles.statDot, { backgroundColor: "#8B2020" }]}
                />
                <Text style={styles.statLabel}>Active Loans</Text>
              </View>
              <Text style={styles.statValue}>{profileData.activeLoans}</Text>
            </View>

            <View style={styles.statItem}>
              <View style={styles.statLeft}>
                <View
                  style={[styles.statDot, { backgroundColor: "#208B20" }]}
                />
                <Text style={styles.statLabel}>Savings</Text>
              </View>
              <Text style={styles.statValue}>{profileData.savings}</Text>
            </View>
          </View>
        </View>

        {/* Invite Others Card */}
        <View style={styles.inviteCard}>
          <View style={styles.inviteContent}>
            <Text style={styles.inviteTitle}>Invite Others</Text>
            <Text style={styles.inviteDescription}>
              Encourage your colleagues to join the cooperative and enjoy
              financial benefits.
            </Text>
          </View>
        </View>

        {/* Menu Items */}
        <View style={styles.menuContainer}>
          {menuItems.map(renderMenuItem)}
        </View>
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
  header: {
    paddingHorizontal: scaleWidth(16),
    paddingTop: scaleHeight(8),
    paddingBottom: scaleHeight(20),
  },
  headerTitle: {
    fontSize: scaleFont(21.14),
    fontWeight: "700",
    color: "#1C1C1C",
    lineHeight: scaleFont(22),
    marginLeft: scaleWidth(10),
  },
  profileSection: {
    alignItems: "center",
    paddingVertical: scaleHeight(20),
  },
  profileImageContainer: {
    marginBottom: scaleHeight(16),
  },
  profileImage: {
    width: scaleWidth(65),
    height: scaleWidth(65),
    borderRadius: scaleWidth(32.5),
  },
  profileName: {
    fontSize: scaleFont(18),
    fontWeight: "700",
    color: "#000000",
    fontFamily: "Inter",
  },
  accountCard: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: scaleWidth(16),
    borderRadius: scaleRadius(8),
    padding: scaleWidth(18),
    marginBottom: scaleHeight(16),
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 4,
  },
  accountHeader: {
    marginBottom: scaleHeight(8),
  },
  accountTitle: {
    fontSize: scaleFont(12),
    color: "#000000",
    fontFamily: "Inter",
  },
  accountBalance: {
    fontSize: scaleFont(20),
    fontWeight: "700",
    color: "#000000",
    fontFamily: "Inter",
    marginBottom: scaleHeight(16),
  },
  progressBarContainer: {
    marginBottom: scaleHeight(16),
  },
  progressBar: {
    height: scaleHeight(12),
    flexDirection: "row",
    borderRadius: scaleRadius(6),
    overflow: "hidden",
    gap: scaleWidth(1),
  },
  progressSegment: {
    height: "100%",
  },
  statsContainer: {
    gap: scaleHeight(8),
  },
  statItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  statLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: scaleWidth(7),
  },
  statDot: {
    width: scaleWidth(10),
    height: scaleWidth(10),
    borderRadius: scaleWidth(5),
  },
  statLabel: {
    fontSize: scaleFont(13.4),
    color: "#000000",
    fontFamily: "Inter",
  },
  statValue: {
    fontSize: scaleFont(14),
    fontWeight: "500",
    color: "#000000",
    fontFamily: "Inter",
  },
  inviteCard: {
    marginHorizontal: scaleWidth(16),
    borderRadius: scaleRadius(20),
    padding: scaleWidth(16),
    marginBottom: scaleHeight(24),
    height: scaleHeight(90),
    justifyContent: "center",
    backgroundColor: "#031A6E",
  },
  inviteContent: {
    flex: 1,
    justifyContent: "center",
  },
  inviteTitle: {
    fontSize: scaleFont(14),
    fontWeight: "700",
    color: "#FFFFFF",
    fontFamily: "Inter",
    marginBottom: scaleHeight(8),
  },
  inviteDescription: {
    fontSize: scaleFont(12),
    color: "#FFFFFF",
    fontFamily: "Inter",
    lineHeight: scaleFont(17),
    width: "80%",
  },
  menuContainer: {
    marginHorizontal: scaleWidth(24),
    gap: scaleHeight(24),
  },
  menuItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  menuItemLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: scaleWidth(8),
  },
  menuIconContainer: {
    width: scaleWidth(36),
    height: scaleWidth(36),
    borderRadius: scaleWidth(21.5),
    backgroundColor: "rgba(3, 26, 110, 0.11)",
    justifyContent: "center",
    alignItems: "center",
  },
  menuItemText: {
    fontSize: scaleFont(14),
    fontWeight: "500",
    color: "#000000",
    fontFamily: "Inter",
  },
  chevronIcon: {
    opacity: 0.6,
  },
});

export default ProfileScreen;
