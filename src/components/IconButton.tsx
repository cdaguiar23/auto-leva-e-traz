import React from "react";
import { Pressable, StyleSheet, ViewStyle } from "react-native";
import { theme } from "../theme/theme";
import { Icon, IconName } from "./Icon";

export function IconButton({
  name,
  onPress,
  accessibilityLabel,
  color = theme.colors.onSurfaceVariant,
  size = 24,
  style
}: {
  name: IconName;
  onPress: () => void;
  accessibilityLabel: string;
  color?: string;
  size?: number;
  style?: ViewStyle;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      style={({ pressed }) => [styles.root, pressed && styles.pressed, style]}
      hitSlop={10}
    >
      <Icon name={name} size={size} color={color} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: {
    width: 40,
    height: 40,
    borderRadius: 9999,
    alignItems: "center",
    justifyContent: "center"
  },
  pressed: {
    backgroundColor: "rgba(25, 28, 30, 0.06)"
  }
});

