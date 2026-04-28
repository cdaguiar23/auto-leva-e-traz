import React, { useMemo } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { AppHeader } from "../../components/AppHeader";
import { IconButton } from "../../components/IconButton";
import { Pill } from "../../components/Pill";
import { Pressable } from "react-native";
import { PrimaryButton } from "../../components/PrimaryButton";
import type { ProfileStackParamList } from "../../navigation/types";
import { useVehicles } from "../../state/vehicles";
import { theme } from "../../theme/theme";

type Props = NativeStackScreenProps<ProfileStackParamList, "VehicleDetails">;

export function VehicleDetailsScreen({ navigation, route }: Props) {
  const { vehicles } = useVehicles();
  const vehicle = useMemo(
    () => vehicles.find((v) => v.id === route.params.vehicleId) ?? null,
    [route.params.vehicleId, vehicles]
  );

  return (
    <View style={styles.root}>
      <AppHeader
        title="Veículo"
        left={<IconButton name="arrow-back" accessibilityLabel="Voltar" onPress={() => navigation.goBack()} />}
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {vehicle ? (
          <>
            <View style={styles.card}>
              <Pill text={vehicle.tag} tone={vehicle.tag === "ATIVO" ? "success" : "neutral"} />
              <Text style={styles.name}>{vehicle.name}</Text>
              <View style={styles.metaRow}>
                <View style={styles.plateChip}>
                  <Text style={styles.plateText}>{vehicle.plate}</Text>
                </View>
                <Text style={styles.details}>• {vehicle.details}</Text>
              </View>
            </View>

            <PrimaryButton
              label="Editar veículo"
              onPress={() => navigation.navigate("VehicleForm", { vehicleId: vehicle.id })}
            />
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Ver relatório"
              onPress={() => navigation.navigate("VehicleReport", { vehicleId: vehicle.id })}
              style={({ pressed }) => [
                styles.secondaryBtn,
                pressed && { opacity: 0.85 }
              ]}
            >
              <Text style={styles.secondaryBtnText}>Ver relatório</Text>
            </Pressable>
          </>
        ) : (
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>Veículo não encontrado</Text>
            <Text style={styles.emptySub}>Ele pode ter sido removido.</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: theme.colors.background
  },
  content: {
    padding: theme.spacing.container,
    paddingBottom: 80,
    gap: 12
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: theme.colors.surfaceVariant,
    padding: 16,
    gap: 10
  },
  name: {
    fontSize: 22,
    fontWeight: "900",
    color: theme.colors.onSurface
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8
  },
  plateChip: {
    backgroundColor: theme.colors.surfaceLow,
    borderWidth: 1,
    borderColor: theme.colors.surfaceVariant,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10
  },
  plateText: {
    fontWeight: "900",
    color: theme.colors.onSurfaceVariant
  },
  details: {
    color: theme.colors.outline,
    fontWeight: "700"
  },
  empty: {
    backgroundColor: theme.colors.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: theme.colors.surfaceVariant,
    padding: 16,
    gap: 6
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: theme.colors.onSurface
  },
  emptySub: {
    color: theme.colors.onSurfaceVariant,
    fontWeight: "700"
  },
  secondaryBtn: {
    height: 58,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: theme.colors.surfaceVariant,
    backgroundColor: theme.colors.surface,
    alignItems: "center",
    justifyContent: "center"
  },
  secondaryBtnText: {
    fontSize: 18,
    fontWeight: "900",
    color: theme.colors.onSurface,
    letterSpacing: 1.5
  }
});
