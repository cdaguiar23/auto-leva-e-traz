import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { AppHeader } from "../../components/AppHeader";
import { Icon } from "../../components/Icon";
import { IconButton } from "../../components/IconButton";
import { Pill } from "../../components/Pill";
import { useBooking } from "../../state/booking";
import { useVehicles } from "../../state/vehicles";
import { theme } from "../../theme/theme";

export function SelectVehicleScreen({
  onBack,
  onAddVehicle
}: {
  onBack: () => void;
  onAddVehicle: () => void;
}) {
  const { booking, setVehicleId } = useBooking();
  const { vehicles } = useVehicles();

  return (
    <View style={styles.root}>
      <AppHeader
        title="Escolher veículo"
        left={<IconButton name="arrow-back" accessibilityLabel="Voltar" onPress={onBack} />}
        right={<IconButton name="add" accessibilityLabel="Novo veículo" onPress={onAddVehicle} />}
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {vehicles.map((v) => {
          const selected = v.id === booking.vehicleId;
          return (
            <Pressable
              key={v.id}
              onPress={() => {
                setVehicleId(v.id);
                onBack();
              }}
              style={({ pressed }) => [
                styles.card,
                selected && styles.cardSelected,
                pressed && { opacity: 0.9 }
              ]}
            >
              <View style={styles.cardHeader}>
                <Pill text={v.tag} tone={v.tag === "ATIVO" ? "success" : "neutral"} />
                {selected ? (
                  <View style={styles.selectedBadge}>
                    <Icon name="check" size={18} color="#fff" />
                    <Text style={styles.selectedText}>Selecionado</Text>
                  </View>
                ) : null}
              </View>

              <Text style={styles.name}>{v.name}</Text>
              <View style={styles.metaRow}>
                <View style={styles.plateChip}>
                  <Text style={styles.plateText}>{v.plate}</Text>
                </View>
                <Text style={styles.details}>• {v.details}</Text>
              </View>
            </Pressable>
          );
        })}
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
  cardSelected: {
    borderColor: "rgba(234, 88, 12, 0.55)"
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  selectedBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 9999,
    backgroundColor: theme.colors.orange
  },
  selectedText: {
    color: "#fff",
    fontWeight: "900"
  },
  name: {
    fontSize: 18,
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
  }
});

