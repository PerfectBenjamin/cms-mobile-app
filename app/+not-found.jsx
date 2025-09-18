/**
 * 404 Not Found Screen
 * Displays when a user navigates to a non-existent route
 */

import { Link, Stack } from "expo-router";
import { StyleSheet, View, Text } from "react-native";
import { COLORS, TYPOGRAPHY } from "../src/constants/constants";
import { scaleFont, scaleWidth, scaleHeight } from "../src/utils/responsive";

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: "Oops!" }} />
      <View style={styles.container}>
        <Text style={styles.title}>This screen does not exist.</Text>
        <Text style={styles.subtitle}>
          The page you&apos;re looking for might have been moved or doesn&apos;t
          exist.
        </Text>
        <Link href="/" style={styles.link}>
          <Text style={styles.linkText}>Go to home screen!</Text>
        </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: scaleWidth(20),
    backgroundColor: COLORS.background,
  },
  title: {
    fontSize: scaleFont(TYPOGRAPHY.fontSize["2xl"]),
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    color: COLORS.textPrimary,
    marginBottom: scaleHeight(20),
    textAlign: "center",
  },
  subtitle: {
    fontSize: scaleFont(TYPOGRAPHY.fontSize.base),
    fontWeight: TYPOGRAPHY.fontWeight.normal,
    color: COLORS.textSecondary,
    marginBottom: scaleHeight(30),
    textAlign: "center",
    paddingHorizontal: scaleWidth(20),
    lineHeight: scaleFont(22),
  },
  link: {
    marginTop: scaleHeight(15),
    paddingVertical: scaleHeight(15),
    paddingHorizontal: scaleWidth(30),
    backgroundColor: COLORS.primary,
    borderRadius: scaleWidth(8),
  },
  linkText: {
    color: COLORS.textWhite,
    fontSize: scaleFont(TYPOGRAPHY.fontSize.lg),
    fontWeight: TYPOGRAPHY.fontWeight.semibold,
  },
});
