/**
 * Notifications Screen
 * Displays a list of user notifications with proper styling and interactions
 */

import React, { useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar as RNStatusBar,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";

// Import utilities and constants
import {
  scaleWidth,
  scaleHeight,
  scaleFont,
  scaleRadius,
} from "../utils/responsive";
import { COLORS, SHADOWS } from "../constants/constants";

// Mock notification data
const MOCK_NOTIFICATIONS = [
  {
    id: "1",
    title: "Your monthly contribution of ₦5,000 has been successfully received",
    time: "08:58 PM",
    icon: "savings",
    iconFamily: "MaterialIcons",
    type: "contribution",
    isRead: true,
  },
  {
    id: "2",
    title: "Your loan application for ₦50,000 has been approved!",
    time: "08:58 PM",
    icon: "business",
    iconFamily: "Ionicons",
    type: "loan",
    isRead: true,
  },
  {
    id: "3",
    title: "Reminder: Your next savings deposit is due in 3 days.",
    time: "08:58 PM",
    icon: "business",
    iconFamily: "Ionicons",
    type: "reminder",
    isRead: true,
  },
  {
    id: "4",
    title: "Welcome! Your cooperative membership has been activated.",
    time: "08:58 PM",
    icon: "person",
    iconFamily: "Ionicons",
    type: "welcome",
    isRead: true,
  },
];

/**
 * Notification Item Component
 * Renders individual notification items
 */
const NotificationItem = ({ notification, isLast }) => {
  const IconComponent =
    notification.iconFamily === "MaterialIcons" ? MaterialIcons : Ionicons;

  return (
    <TouchableOpacity
      style={[
        styles.notificationItem,
        !notification.isRead && styles.unreadNotification,
      ]}
      activeOpacity={0.7}
    >
      <View style={styles.notificationContent}>
        <View style={styles.iconContainer}>
          <View style={styles.iconBackground}>
            <IconComponent
              name={notification.icon}
              size={scaleFont(16)}
              color={COLORS.iconAccent}
            />
          </View>
        </View>

        <View style={styles.textContainer}>
          <Text
            style={[
              styles.notificationTitle,
              !notification.isRead && styles.unreadText,
            ]}
          >
            {notification.title}
          </Text>
          <Text style={styles.notificationTime}>{notification.time}</Text>
        </View>

        {!notification.isRead && <View style={styles.unreadDot} />}
      </View>

      {!isLast && <View style={styles.divider} />}
    </TouchableOpacity>
  );
};

/**
 * Main NotificationsScreen component
 */
export default function NotificationsScreen({ onBack }) {
  /**
   * Handle back button press
   */
  const handleBackPress = useCallback(() => {
    if (onBack) {
      onBack();
    }
  }, [onBack]);

  return (
    <SafeAreaView style={styles.container}>
      {/* Status bar configuration */}
      <RNStatusBar barStyle="dark-content" backgroundColor="transparent" />
      <StatusBar
        style="dark"
        backgroundColor="transparent"
        translucent={false}
      />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={handleBackPress}
          activeOpacity={0.7}
        >
          <Ionicons
            name="chevron-back"
            size={scaleFont(20)}
            color={COLORS.textPrimary}
          />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notifications</Text>
      </View>

      {/* Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Today section */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Today</Text>
          </View>

          {/* Notifications card */}
          <View style={styles.notificationsCard}>
            {MOCK_NOTIFICATIONS.map((notification, index) => (
              <NotificationItem
                key={notification.id}
                notification={notification}
                isLast={index === MOCK_NOTIFICATIONS.length - 1}
              />
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: scaleWidth(16),
    paddingVertical: scaleHeight(16),
    position: "relative",
  },
  backButton: {
    position: "absolute",
    left: scaleWidth(16),
    width: scaleWidth(22),
    height: scaleWidth(22),
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: {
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
    paddingBottom: scaleHeight(100), // Space for bottom navigation
  },
  sectionContainer: {
    paddingHorizontal: scaleWidth(16),
    paddingTop: scaleHeight(20),
  },
  sectionHeader: {
    marginBottom: scaleHeight(16),
  },
  sectionTitle: {
    fontSize: scaleFont(16),
    fontWeight: "600",
    color: COLORS.textPrimary,
  },
  notificationsCard: {
    backgroundColor: COLORS.backgroundWhite,
    borderRadius: scaleRadius(16),
    paddingHorizontal: scaleWidth(20),
    paddingVertical: scaleHeight(20),
    ...SHADOWS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  notificationItem: {
    paddingVertical: scaleHeight(12),
  },
  unreadNotification: {
    backgroundColor: COLORS.backgroundLight,
    borderRadius: scaleRadius(12),
    paddingHorizontal: scaleWidth(12),
    marginHorizontal: scaleWidth(-12),
  },
  notificationContent: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: scaleWidth(16),
  },
  iconContainer: {
    width: scaleWidth(40),
    height: scaleWidth(40),
    justifyContent: "center",
    alignItems: "center",
  },
  iconBackground: {
    width: scaleWidth(40),
    height: scaleWidth(40),
    borderRadius: scaleRadius(8),
    backgroundColor: COLORS.backgroundLight,
    justifyContent: "center",
    alignItems: "center",
  },
  textContainer: {
    flex: 1,
    gap: scaleHeight(6),
  },
  notificationTitle: {
    fontSize: scaleFont(14),
    fontWeight: "500",
    color: COLORS.textPrimary,
    lineHeight: scaleFont(20),
    flex: 1,
  },
  unreadText: {
    fontWeight: "700",
    color: COLORS.textDark,
  },
  notificationTime: {
    fontSize: scaleFont(12),
    fontWeight: "400",
    color: COLORS.textSecondary,
    lineHeight: scaleFont(16),
  },
  unreadDot: {
    width: scaleWidth(8),
    height: scaleWidth(8),
    borderRadius: scaleRadius(4),
    backgroundColor: COLORS.primary,
    marginTop: scaleHeight(8),
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.divider,
    marginTop: scaleHeight(12),
    marginHorizontal: scaleWidth(-12),
  },
});
