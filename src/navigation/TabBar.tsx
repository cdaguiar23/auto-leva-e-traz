import React from "react";
import type { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { getFocusedRouteNameFromRoute } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BottomTabs, TabKey } from "../components/BottomTabs";
import { theme } from "../theme/theme";

export function TabBar({ state, navigation }: BottomTabBarProps) {
  const activeRoute = state.routes[state.index];
  const activeTab = activeRoute.name as TabKey;

  if (activeTab === "Services") {
    const nested = getFocusedRouteNameFromRoute(activeRoute) ?? "Workshops";
    if (nested !== "Workshops") return null;
  }

  if (activeTab === "Profile") {
    const nested = getFocusedRouteNameFromRoute(activeRoute) ?? "ProfileHome";
    if (nested !== "ProfileHome") return null;
  }

  return (
    <SafeAreaView edges={["bottom"]} style={{ backgroundColor: theme.colors.surface }}>
      <BottomTabs
        activeTab={activeTab}
        onTabPress={(tab) => {
          const isFocused = tab === activeTab;
          if (isFocused) return;
          navigation.navigate(tab as never);
        }}
      />
    </SafeAreaView>
  );
}
