import React, { useState } from "react";
import { Alert, Linking, Pressable, StyleSheet, Text, View } from "react-native";
import { AppHeader } from "../components/AppHeader";
import { Icon } from "../components/Icon";
import { IconButton } from "../components/IconButton";
import { driver } from "../data/mock";
import { theme } from "../theme/theme";

export function TrackingScreen() {
  const [status, setStatus] = useState<"A caminho" | "Cancelado">("A caminho");

  const contact = () => {
    Alert.alert("Contatar motorista", driver.name, [
      {
        text: "Ligar",
        onPress: async () => {
          try {
            await Linking.openURL(`tel:${driver.phone}`);
          } catch {
            Alert.alert("Contato", "Não foi possível abrir o discador.");
          }
        }
      },
      {
        text: "SMS",
        onPress: async () => {
          try {
            await Linking.openURL(`sms:${driver.phone}`);
          } catch {
            Alert.alert("Contato", "Não foi possível abrir o app de mensagens.");
          }
        }
      },
      { text: "Fechar", style: "cancel" }
    ]);
  };

  const cancel = () => {
    if (status === "Cancelado") return;
    Alert.alert("Cancelar serviço", "Deseja cancelar o serviço em andamento?", [
      { text: "Não", style: "cancel" },
      {
        text: "Sim, cancelar",
        style: "destructive",
        onPress: () => setStatus("Cancelado")
      }
    ]);
  };

  return (
    <View style={styles.root}>
      <AppHeader
        title="Leva & Traz Auto"
        left={
          <View style={styles.avatar}>
            <Icon name="person" size={18} color={theme.colors.onSurfaceVariant} />
          </View>
        }
        right={
          <IconButton
            name="notifications-none"
            accessibilityLabel="Notificações"
            onPress={() => {}}
          />
        }
      />

      <View style={styles.map}>
        <View style={styles.mapTint} />
        <View style={styles.route} />

        <View style={styles.statusCard}>
          <View style={styles.statusDot} />
          <View style={{ flex: 1 }}>
            <Text style={styles.statusLabel}>STATUS ATUAL</Text>
            <Text style={styles.statusValue}>
              {status === "Cancelado" ? "Serviço cancelado" : "A caminho da oficina"}
            </Text>
          </View>
        </View>

        <View style={styles.sheet}>
          <View style={styles.sheetTop}>
            <View style={styles.driverAvatar}>
              <Icon name="person" size={30} color={theme.colors.onSurfaceVariant} />
              <View style={styles.onlineDot} />
            </View>

            <View style={{ flex: 1, gap: 6 }}>
              <Text style={styles.driverName}>{driver.name}</Text>
              <View style={styles.driverMeta}>
                <Icon name="star" size={18} color={theme.colors.orange} />
                <Text style={styles.driverMetaText}>{driver.rating}</Text>
                <Text style={styles.driverMetaMuted}>({driver.trips})</Text>
              </View>
            </View>

            <View style={styles.plate}>
              <Text style={styles.plateLabel}>VEÍCULO</Text>
              <Text style={styles.plateValue}>{driver.vehiclePlate}</Text>
            </View>
          </View>

          <View style={styles.actions}>
            <Pressable
              onPress={contact}
              style={({ pressed }) => [styles.actionPrimary, pressed && styles.pressed]}
            >
              <Icon name="chat-bubble-outline" size={20} color="#fff" />
              <Text style={styles.actionPrimaryText}>Contatar</Text>
            </Pressable>
            <Pressable
              onPress={cancel}
              style={({ pressed }) => [
                styles.actionSecondary,
                status === "Cancelado" && { opacity: 0.5 },
                pressed && styles.pressed
              ]}
            >
              <Icon name="close" size={20} color={theme.colors.onSurfaceVariant} />
              <Text style={styles.actionSecondaryText}>Cancelar</Text>
            </Pressable>
          </View>

          <View style={styles.etaRow}>
            <View style={styles.etaCell}>
              <Icon name="schedule" size={20} color={theme.colors.orange} />
              <Text style={styles.etaText}>Chegada em {driver.etaMinutes} min</Text>
            </View>
            <View style={styles.etaDivider} />
            <View style={styles.etaCell}>
              <Text style={styles.etaText}>Distância: {driver.distanceKm} km</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: theme.colors.background
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.surfaceLow,
    borderWidth: 1,
    borderColor: theme.colors.surfaceVariant,
    alignItems: "center",
    justifyContent: "center"
  },
  map: {
    flex: 1,
    backgroundColor: theme.colors.surfaceDim
  },
  mapTint: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(25, 28, 30, 0.08)"
  },
  route: {
    position: "absolute",
    top: 120,
    left: "62%",
    height: 520,
    borderLeftWidth: 6,
    borderLeftColor: theme.colors.orange,
    borderStyle: "dashed",
    transform: [{ rotate: "10deg" }]
  },
  statusCard: {
    position: "absolute",
    top: 36,
    left: theme.spacing.container,
    right: theme.spacing.container,
    maxWidth: 320,
    backgroundColor: theme.colors.surface,
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    shadowColor: "#0f172a",
    shadowOpacity: 0.12,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 10 },
    elevation: 4
  },
  statusDot: {
    width: 14,
    height: 14,
    borderRadius: theme.radius.full,
    backgroundColor: "rgba(234, 88, 12, 0.55)"
  },
  statusLabel: {
    fontSize: 12,
    letterSpacing: 1.6,
    fontWeight: "900",
    color: theme.colors.onSurfaceVariant
  },
  statusValue: {
    fontSize: 20,
    fontWeight: "900",
    color: theme.colors.onSurface
  },
  sheet: {
    position: "absolute",
    left: theme.spacing.container,
    right: theme.spacing.container,
    bottom: theme.spacing.lg,
    backgroundColor: theme.colors.surface,
    borderRadius: 22,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: theme.colors.surfaceVariant
  },
  sheetTop: {
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
    gap: 14
  },
  driverAvatar: {
    width: 64,
    height: 64,
    borderRadius: theme.radius.full,
    backgroundColor: "rgba(81, 96, 114, 0.12)",
    alignItems: "center",
    justifyContent: "center"
  },
  onlineDot: {
    position: "absolute",
    right: 6,
    bottom: 6,
    width: 12,
    height: 12,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.green,
    borderWidth: 2,
    borderColor: theme.colors.surface
  },
  driverName: {
    fontSize: 26,
    fontWeight: "900",
    color: theme.colors.onSurface
  },
  driverMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6
  },
  driverMetaText: {
    fontSize: 16,
    fontWeight: "900",
    color: theme.colors.onSurface
  },
  driverMetaMuted: {
    fontSize: 16,
    color: theme.colors.outline
  },
  plate: {
    alignItems: "flex-end",
    gap: 4
  },
  plateLabel: {
    fontSize: 12,
    fontWeight: "900",
    letterSpacing: 1.2,
    color: theme.colors.outline
  },
  plateValue: {
    fontSize: 18,
    fontWeight: "900",
    color: theme.colors.onSurface
  },
  actions: {
    flexDirection: "row",
    gap: 12,
    paddingHorizontal: 18,
    paddingBottom: 16
  },
  actionPrimary: {
    flex: 1,
    height: 54,
    borderRadius: 16,
    backgroundColor: theme.colors.primary,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 10
  },
  actionPrimaryText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "900"
  },
  actionSecondary: {
    flex: 1,
    height: 54,
    borderRadius: 16,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.surfaceVariant,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 10
  },
  actionSecondaryText: {
    color: theme.colors.onSurfaceVariant,
    fontSize: 18,
    fontWeight: "900"
  },
  pressed: {
    opacity: 0.85
  },
  etaRow: {
    backgroundColor: "rgba(234, 88, 12, 0.10)",
    paddingHorizontal: 18,
    paddingVertical: 16,
    flexDirection: "row",
    alignItems: "center"
  },
  etaCell: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 10
  },
  etaDivider: {
    width: 1,
    height: 18,
    backgroundColor: "rgba(234, 88, 12, 0.25)"
  },
  etaText: {
    color: theme.colors.orange,
    fontWeight: "900",
    fontSize: 16
  }
});
