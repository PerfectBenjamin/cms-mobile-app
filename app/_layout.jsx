import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { useStatusBar } from "../src/hooks/useStatusBar";
import { BalanceVisibilityProvider } from "../src/contexts/BalanceVisibilityContext";
import { NavigationProvider } from "../src/contexts/NavigationContext";
import { BottomNavigationProvider } from "../src/contexts/BottomNavigationContext";
import TabNavigator from "../src/components/navigation/TabNavigator";

export default function RootLayout() {
  // Force status bar to always be dark
  useStatusBar();

  return (
    <NavigationProvider>
      <BalanceVisibilityProvider>
        <BottomNavigationProvider>
          <Stack
            screenOptions={{
              headerShown: false,
              gestureEnabled: false,
            }}
          >
            <Stack.Screen
              name="index"
              options={{
                headerShown: false,
                gestureEnabled: false,
              }}
            />
            <Stack.Screen
              name="+not-found"
              options={{
                gestureEnabled: true,
              }}
            />
          </Stack>
          <StatusBar
            style="dark"
            backgroundColor="transparent"
            translucent={false}
            hidden={false}
            animated={false}
          />
        </BottomNavigationProvider>
      </BalanceVisibilityProvider>
    </NavigationProvider>
  );
}
