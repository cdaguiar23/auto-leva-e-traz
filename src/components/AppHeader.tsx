import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { theme } from "../theme/theme";

export function AppHeader({
  title,
  left,
  right
}: {
  title: string;
  left?: React.ReactNode;
  right?: React.ReactNode;
}) {
  return (
    <SafeAreaView edges={["top"]} style={styles.safe}>
      <View style={styles.root}>
        <View style={styles.left}>
          {left ? <View style={styles.leftSlot}>{left}</View> : null}
          <Text style={styles.title} numberOfLines={1}>
            {title}
          </Text>
        </View>
        <View style={styles.right}>{right}</View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    backgroundColor: theme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.surfaceVariant
  },
  root: {
    height: 56,
    paddingHorizontal: theme.spacing.container,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  left: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 12
  },
  leftSlot: {
    alignItems: "center",
    justifyContent: "center"
  },
  title: {
    color: theme.colors.onSurface,
    fontSize: 22,
    fontWeight: "800",
    letterSpacing: -0.5
  },
  right: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8
  }
});
