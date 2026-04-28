import React from "react";
import { MaterialIcons } from "@expo/vector-icons";

export type IconName = string;

export function Icon({
  name,
  size = 24,
  color
}: {
  name: IconName;
  size?: number;
  color?: string;
}) {
  const glyphMap = MaterialIcons.glyphMap as Record<string, number>;
  const safeName = glyphMap[name] != null ? name : "help-outline";
  return <MaterialIcons name={safeName as any} size={size} color={color} />;
}
