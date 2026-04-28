import React from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, ViewStyle } from "react-native";
import { theme } from "../theme/theme";

export function PrimaryButton({
  label,
  onPress,
  style,
  loading
}: {
  label: string;
  onPress: () => void;
  style?: ViewStyle;
  loading?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={loading ? undefined : onPress}
      style={({ pressed }) => [styles.root, pressed && styles.pressed, style]}
    >
      {loading ? (
        <ActivityIndicator color="#fff" />
      ) : (
        <Text style={styles.label}>{label}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: {
    backgroundColor: theme.colors.orange,
    paddingVertical: 18,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center"
  },
  pressed: {
    opacity: 0.8
  },
  label: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "900",
    letterSpacing: 2
  }
});

