import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { theme } from "../theme/theme";
import { Icon, IconName } from "./Icon";

export type TabKey = "Explore" | "Services" | "Tracking" | "Profile";

type TabItem = {
  key: TabKey;
  label: string;
  icon: IconName;
};

const ITEMS: TabItem[] = [
  { key: "Explore", label: "INÍCIO", icon: "map" },
  { key: "Services", label: "SERVIÇOS", icon: "settings" },
  { key: "Tracking", label: "RASTREIO", icon: "local-shipping" },
  { key: "Profile", label: "PERFIL", icon: "person" }
];

export function BottomTabs({
  activeTab,
  onTabPress
}: {
  activeTab: TabKey;
  onTabPress: (tab: TabKey) => void;
}) {
  return (
    <View style={styles.root}>
      {ITEMS.map((item) => {
        const isActive = item.key === activeTab;
        return (
          <Pressable
            key={item.key}
            accessibilityRole="button"
            accessibilityLabel={item.label}
            onPress={() => onTabPress(item.key)}
            style={({ pressed }) => [
              styles.item,
              pressed && styles.pressed,
              isActive && styles.itemActive
            ]}
          >
            <Icon
              name={item.icon}
              size={24}
              color={isActive ? theme.colors.orange : theme.colors.outline}
            />
            <Text style={[styles.label, isActive && styles.labelActive]}>
              {item.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: "row",
    backgroundColor: theme.colors.surface,
    borderTopWidth: 1,
    borderTopColor: theme.colors.surfaceVariant,
    paddingBottom: 10,
    paddingTop: 8
  },
  item: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    paddingVertical: 6,
    borderRadius: theme.radius.full,
    marginHorizontal: 10
  },
  itemActive: {
    backgroundColor: "rgba(234, 88, 12, 0.10)"
  },
  pressed: {
    opacity: 0.7
  },
  label: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1,
    color: theme.colors.outline
  },
  labelActive: {
    color: theme.colors.orange
  }
});
