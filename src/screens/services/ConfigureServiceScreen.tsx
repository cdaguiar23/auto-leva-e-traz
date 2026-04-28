import React from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View
} from "react-native";
import { AppHeader } from "../../components/AppHeader";
import { Icon } from "../../components/Icon";
import { IconButton } from "../../components/IconButton";
import { PrimaryButton } from "../../components/PrimaryButton";
import { useBooking, ServiceType } from "../../state/booking";
import { useVehicles } from "../../state/vehicles";
import { theme } from "../../theme/theme";
import { formatBRL } from "../../utils/format";

type ServiceOption = {
  value: ServiceType;
  title: string;
  description: string;
  icon: React.ComponentProps<typeof Icon>["name"];
};

const OPTIONS: ServiceOption[] = [
  {
    value: "APENAS_LEVAR",
    title: "Apenas Levar",
    description: "Transporte unidirecional para o destino final.",
    icon: "outgoing-mail"
  },
  {
    value: "APENAS_BUSCAR",
    title: "Apenas Buscar",
    description: "Coleta de itens no local indicado.",
    icon: "move-to-inbox"
  },
  {
    value: "LEVAR_E_BUSCAR",
    title: "Levar e Buscar",
    description: "Logística reversa completa (ida e volta).",
    icon: "sync-alt"
  }
];

export function ConfigureServiceScreen({
  onBack,
  onChangeVehicle,
  onNewVehicle,
  onProceed
}: {
  onBack: () => void;
  onChangeVehicle: () => void;
  onNewVehicle: () => void;
  onProceed: () => void;
}) {
  const { booking, pricing, setServiceType } = useBooking();
  const { vehicles } = useVehicles();
  const selectedVehicle =
    vehicles.find((v) => v.id === booking.vehicleId) ?? vehicles[0];

  return (
    <View style={styles.root}>
      <AppHeader
        title="Leva & Traz Auto"
        left={
          <IconButton name="arrow-back" accessibilityLabel="Voltar" onPress={onBack} />
        }
        right={
          <>
            <IconButton
              name="notifications-none"
              accessibilityLabel="Notificações"
              onPress={() => {}}
            />
            <View style={styles.avatar}>
              <Icon name="person" size={18} color={theme.colors.onSurfaceVariant} />
            </View>
          </>
        }
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ gap: 8 }}>
          <Text style={styles.h1}>Configurar Serviço</Text>
          <Text style={styles.sub}>
            Personalize os detalhes da sua logística e transporte.
          </Text>
        </View>

        <View style={{ gap: 12 }}>
          <View style={styles.sectionRow}>
            <Icon name="settings-suggest" size={22} color={theme.colors.orange} />
            <Text style={styles.sectionTitle}>TIPO DE SERVIÇO</Text>
          </View>

          <View style={{ gap: 12 }}>
            {OPTIONS.map((opt) => {
              const selected = booking.serviceType === opt.value;
              return (
                <Pressable
                  key={opt.value}
                  onPress={() => setServiceType(opt.value)}
                  style={({ pressed }) => [
                    styles.option,
                    selected && styles.optionSelected,
                    pressed && { opacity: 0.9 }
                  ]}
                >
                  <View style={styles.optionIcon}>
                    <Icon
                      name={opt.icon}
                      size={22}
                      color={selected ? theme.colors.orange : theme.colors.onSurfaceVariant}
                    />
                  </View>
                  <View style={{ flex: 1, gap: 4 }}>
                    <Text style={styles.optionTitle}>{opt.title}</Text>
                    <Text style={styles.optionDesc}>{opt.description}</Text>
                  </View>
                  <View style={[styles.radio, selected && styles.radioSelected]}>
                    {selected ? <View style={styles.radioDot} /> : null}
                  </View>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={{ gap: 12 }}>
          <View style={styles.vehicleHeader}>
            <View style={styles.sectionRow}>
              <Icon name="directions-car" size={22} color={theme.colors.orange} />
              <Text style={styles.sectionTitle}>VEÍCULO SELECIONADO</Text>
            </View>
            <Pressable onPress={onChangeVehicle}>
              <Text style={styles.change}>ALTERAR</Text>
            </Pressable>
          </View>

          <View style={styles.vehicleCard}>
            <View style={styles.vehicleIcon}>
              <Icon name="directions-car" size={26} color="#fff" />
            </View>
            <View style={{ flex: 1, gap: 8 }}>
              <Text style={styles.vehicleName}>{selectedVehicle?.name ?? "Veículo"}</Text>
              <View style={styles.vehicleMeta}>
                <View style={styles.plateChip}>
                  <Text style={styles.plateChipText}>{selectedVehicle?.plate ?? "---"}</Text>
                </View>
                <Text style={styles.vehicleDetail}>{selectedVehicle?.details ?? ""}</Text>
              </View>
            </View>
          </View>

          <View style={styles.vehicleActions}>
            <Pressable style={styles.vehicleAction} onPress={onNewVehicle}>
              <Icon name="add-circle-outline" size={22} color={theme.colors.secondary} />
              <Text style={styles.vehicleActionText}>Novo Veículo</Text>
            </Pressable>
            <Pressable style={styles.vehicleAction} onPress={onChangeVehicle}>
              <Icon name="directions-car" size={22} color={theme.colors.secondary} />
              <Text style={styles.vehicleActionText}>Escolher</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.summary}>
          <Text style={styles.summaryLabel}>RESUMO DA CONFIGURAÇÃO</Text>
          <Text style={styles.summaryTotal}>{formatBRL(pricing.total)}</Text>
        </View>

        <PrimaryButton label="PROSSEGUIR" onPress={onProceed} />
      </ScrollView>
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
  content: {
    padding: theme.spacing.container,
    paddingBottom: 80,
    gap: 22
  },
  h1: {
    fontSize: 42,
    fontWeight: "900",
    color: theme.colors.onSurface,
    letterSpacing: -1
  },
  sub: {
    fontSize: 16,
    color: theme.colors.onSurfaceVariant
  },
  sectionRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: theme.colors.onSurface,
    letterSpacing: 0.5
  },
  option: {
    backgroundColor: theme.colors.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: theme.colors.surfaceVariant,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 14
  },
  optionSelected: {
    borderColor: "rgba(234, 88, 12, 0.35)"
  },
  optionIcon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: theme.colors.surfaceLow,
    alignItems: "center",
    justifyContent: "center"
  },
  optionTitle: {
    fontSize: 22,
    fontWeight: "900",
    color: theme.colors.onSurface
  },
  optionDesc: {
    color: theme.colors.onSurfaceVariant,
    fontWeight: "700"
  },
  radio: {
    width: 26,
    height: 26,
    borderRadius: theme.radius.full,
    borderWidth: 2,
    borderColor: theme.colors.surfaceVariant,
    alignItems: "center",
    justifyContent: "center"
  },
  radioSelected: {
    borderColor: theme.colors.orange
  },
  radioDot: {
    width: 12,
    height: 12,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.orange
  },
  vehicleHeader: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between"
  },
  change: {
    color: theme.colors.orange,
    fontWeight: "900",
    letterSpacing: 0.5
  },
  vehicleCard: {
    backgroundColor: theme.colors.primaryContainer,
    borderRadius: 18,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    overflow: "hidden"
  },
  vehicleIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: "rgba(255,255,255,0.10)",
    alignItems: "center",
    justifyContent: "center"
  },
  vehicleName: {
    fontSize: 24,
    fontWeight: "900",
    color: "#fff"
  },
  vehicleMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10
  },
  plateChip: {
    backgroundColor: theme.colors.orange,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10
  },
  plateChipText: {
    color: "#fff",
    fontWeight: "900",
    letterSpacing: 1
  },
  vehicleDetail: {
    color: "rgba(255,255,255,0.6)",
    fontWeight: "800"
  },
  vehicleActions: {
    flexDirection: "row",
    gap: 12
  },
  vehicleAction: {
    flex: 1,
    height: 54,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: theme.colors.surfaceVariant,
    backgroundColor: theme.colors.surface,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 10
  },
  vehicleActionText: {
    fontWeight: "900",
    color: theme.colors.onSurfaceVariant
  },
  summary: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  summaryLabel: {
    fontWeight: "900",
    letterSpacing: 2,
    color: theme.colors.outline
  },
  summaryTotal: {
    fontSize: 28,
    fontWeight: "900",
    color: theme.colors.onSurface
  }
});
