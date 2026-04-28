import React, { useMemo } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { AppHeader } from "../../components/AppHeader";
import { Icon } from "../../components/Icon";
import { IconButton } from "../../components/IconButton";
import type { ProfileStackParamList } from "../../navigation/types";
import { useVehicles } from "../../state/vehicles";
import { theme } from "../../theme/theme";

type Props = NativeStackScreenProps<ProfileStackParamList, "VehicleReport">;

function hashNumber(seed: string) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return h;
}

export function VehicleReportScreen({ navigation, route }: Props) {
  const { vehicles } = useVehicles();
  const vehicle = useMemo(
    () => vehicles.find((v) => v.id === route.params.vehicleId) ?? null,
    [route.params.vehicleId, vehicles]
  );

  const stats = useMemo(() => {
    const seed = hashNumber(route.params.vehicleId);
    const trips = 12 + (seed % 28);
    const km = 120 + (seed % 640);
    const maintenance = 1 + (seed % 4);
    const rating = 4.4 + ((seed % 50) / 100);
    return { trips, km, maintenance, rating: Number(rating.toFixed(2)) };
  }, [route.params.vehicleId]);

  return (
    <View style={styles.root}>
      <AppHeader
        title="Relatório"
        left={<IconButton name="arrow-back" accessibilityLabel="Voltar" onPress={() => navigation.goBack()} />}
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <View style={styles.heroIcon}>
            <Icon name="bar-chart" size={26} color={theme.colors.orange} />
          </View>
          <View style={{ flex: 1, gap: 4 }}>
            <Text style={styles.heroTitle} numberOfLines={1}>
              {vehicle?.name ?? "Veículo"}
            </Text>
            <Text style={styles.heroSub}>
              Resumo (mock) dos últimos 30 dias.
            </Text>
          </View>
        </View>

        <View style={styles.grid}>
          <View style={styles.metric}>
            <Text style={styles.metricLabel}>VIAGENS</Text>
            <Text style={styles.metricValue}>{stats.trips}</Text>
          </View>
          <View style={styles.metric}>
            <Text style={styles.metricLabel}>KM RODADOS</Text>
            <Text style={styles.metricValue}>{stats.km}</Text>
          </View>
          <View style={styles.metric}>
            <Text style={styles.metricLabel}>MANUTENÇÕES</Text>
            <Text style={styles.metricValue}>{stats.maintenance}</Text>
          </View>
          <View style={styles.metric}>
            <Text style={styles.metricLabel}>AVALIAÇÃO</Text>
            <Text style={styles.metricValue}>{stats.rating}</Text>
          </View>
        </View>

        <View style={styles.note}>
          <Text style={styles.noteText}>
            Esta tela é um relatório demonstrativo. Próximo passo: integrar com backend
            para métricas reais.
          </Text>
        </View>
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
    gap: 16
  },
  hero: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: theme.colors.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: theme.colors.surfaceVariant,
    padding: 16
  },
  heroIcon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: "rgba(234, 88, 12, 0.10)",
    alignItems: "center",
    justifyContent: "center"
  },
  heroTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: theme.colors.onSurface
  },
  heroSub: {
    color: theme.colors.onSurfaceVariant,
    fontWeight: "700"
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12
  },
  metric: {
    width: "48%",
    backgroundColor: theme.colors.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: theme.colors.surfaceVariant,
    padding: 16,
    gap: 6
  },
  metricLabel: {
    fontSize: 12,
    fontWeight: "900",
    letterSpacing: 1.4,
    color: theme.colors.onSurfaceVariant
  },
  metricValue: {
    fontSize: 28,
    fontWeight: "900",
    color: theme.colors.onSurface
  },
  note: {
    backgroundColor: "rgba(37, 99, 235, 0.10)",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "rgba(37, 99, 235, 0.18)",
    padding: 16
  },
  noteText: {
    color: theme.colors.onSurface,
    fontWeight: "800",
    lineHeight: 20
  }
});

