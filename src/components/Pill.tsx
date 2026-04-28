import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { theme } from "../theme/theme";

export function Pill({
  text,
  tone = "neutral"
}: {
  text: string;
  tone?: "neutral" | "success" | "warning";
}) {
  const bg =
    tone === "success"
      ? "rgba(22, 163, 74, 0.14)"
      : tone === "warning"
        ? "rgba(234, 88, 12, 0.14)"
        : "rgba(81, 96, 114, 0.12)";
  const fg =
    tone === "success"
      ? theme.colors.green
      : tone === "warning"
        ? theme.colors.orange
        : theme.colors.secondary;

  return (
    <View style={[styles.root, { backgroundColor: bg }]}>
      <Text style={[styles.text, { color: fg }]}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: theme.radius.full,
    alignSelf: "flex-start"
  },
  text: {
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 0.4
  }
});

