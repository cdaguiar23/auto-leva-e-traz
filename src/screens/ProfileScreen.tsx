import React from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View
} from "react-native";
import { AppHeader } from "../components/AppHeader";
import { Icon } from "../components/Icon";
import { IconButton } from "../components/IconButton";
import { Pill } from "../components/Pill";
import { profile } from "../data/mock";
import { useAuth } from "../state/auth";
import { useVehicles } from "../state/vehicles";
import { useWorkshops } from "../state/workshops";
import { theme } from "../theme/theme";

export function ProfileScreen({
  onAddVehicle,
  onEditProfile,
  onVehicleSettings,
  onVehicleReport
}: {
  onAddVehicle: () => void;
  onEditProfile: () => void;
  onVehicleSettings: (vehicleId: string) => void;
  onVehicleReport: (vehicleId: string) => void;
}) {
  const { user, signOut } = useAuth();
  const { vehicles } = useVehicles();
  const { workshops } = useWorkshops();
  const displayName = user?.name ?? profile.name;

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
          <>
            <IconButton
              name="notifications-none"
              accessibilityLabel="Notificações"
              onPress={() => {}}
            />
            <IconButton
              name="logout"
              accessibilityLabel="Sair"
              onPress={signOut}
            />
          </>
        }
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.profileCard}>
          <View style={styles.profileAvatar}>
            <Icon name="person" size={36} color={theme.colors.onSurfaceVariant} />
            <Pressable onPress={onEditProfile} style={styles.editDot}>
              <Icon name="edit" size={16} color="#fff" />
            </Pressable>
          </View>
          <Text style={styles.profileName}>{displayName}</Text>
          <View style={styles.profileMeta}>
            <Icon name="settings" size={16} color={theme.colors.outline} />
            <Text style={styles.profileMetaText}>
              {profile.tier} • {profile.rating} ★
            </Text>
          </View>
          <View style={styles.profileStats}>
            <View style={styles.stat}>
              <Text style={styles.statLabel}>ENTREGAS</Text>
              <Text style={styles.statValue}>{profile.deliveries}</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statLabel}>MEMBRO DESDE</Text>
              <Text style={styles.statValue}>{profile.memberSince}</Text>
            </View>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <View style={{ flex: 1, gap: 4 }}>
            <Text style={styles.sectionTitle}>Meus Veículos</Text>
            <Text style={styles.sectionSubtitle}>Gerencie sua frota pessoal</Text>
          </View>
          <Pressable style={styles.addVehicle} onPress={onAddVehicle}>
            <Icon name="add" size={20} color="#fff" />
            <Text style={styles.addVehicleText}>Adicionar Novo Veículo</Text>
          </Pressable>
        </View>

        {vehicles.map((v) => (
          <View key={v.id} style={styles.vehicleCard}>
            <View style={styles.vehicleImage}>
              <Pill
                text={v.tag}
                tone={v.tag === "ATIVO" ? "success" : "neutral"}
              />
            </View>
            <View style={styles.vehicleBody}>
              <View style={{ flex: 1, gap: 10 }}>
                <Text style={styles.vehicleName}>{v.name}</Text>
                <View style={styles.vehicleMeta}>
                  <View style={styles.plateChip}>
                    <Text style={styles.plateChipText}>{v.plate}</Text>
                  </View>
                  <Text style={styles.vehicleDetail}>• {v.details}</Text>
                </View>
              </View>
              <View style={styles.vehicleActions}>
                <IconButton
                  name="settings"
                  accessibilityLabel="Configurações"
                  onPress={() => onVehicleSettings(v.id)}
                />
                <IconButton
                  name="bar-chart"
                  accessibilityLabel="Relatórios"
                  onPress={() => onVehicleReport(v.id)}
                />
              </View>
            </View>
          </View>
        ))}

        <View style={{ gap: 6 }}>
          <Text style={styles.sectionTitle}>Oficinas Favoritas</Text>
          <Text style={styles.sectionSubtitle}>
            Seus centros de serviço de confiança
          </Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.favRow}>
            {workshops.slice(0, 3).map((w) => (
              <View key={w.id} style={styles.favCard}>
                <View style={styles.favImage} />
                <View style={styles.favBody}>
                  <View style={styles.favTitleRow}>
                    <Text style={styles.favTitle} numberOfLines={1}>
                      {w.name}
                    </Text>
                    <Icon name="star" size={18} color={theme.colors.orange} />
                  </View>
                  <Text style={styles.favSub} numberOfLines={1}>
                    {w.specialty}
                  </Text>
                  <View style={styles.favBadges}>
                    <Pill text="Aberto" tone="success" />
                    <Pill text="24 Horas" tone="neutral" />
                  </View>
                </View>
              </View>
            ))}
          </View>
        </ScrollView>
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
    paddingBottom: 140,
    gap: 18
  },
  profileCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: theme.colors.surfaceVariant,
    padding: 18,
    alignItems: "center",
    gap: 10,
    shadowColor: "#0f172a",
    shadowOpacity: 0.08,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 3
  },
  profileAvatar: {
    width: 86,
    height: 86,
    borderRadius: theme.radius.full,
    backgroundColor: "rgba(81, 96, 114, 0.12)",
    alignItems: "center",
    justifyContent: "center"
  },
  editDot: {
    position: "absolute",
    right: 0,
    bottom: 0,
    width: 34,
    height: 34,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.orange,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
    borderColor: theme.colors.surface
  },
  profileName: {
    fontSize: 28,
    fontWeight: "900",
    color: theme.colors.onSurface,
    letterSpacing: -0.6
  },
  profileMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8
  },
  profileMetaText: {
    color: theme.colors.onSurfaceVariant,
    fontSize: 16,
    fontWeight: "700"
  },
  profileStats: {
    flexDirection: "row",
    gap: 10,
    marginTop: 6
  },
  stat: {
    flex: 1,
    padding: 12,
    borderRadius: 16,
    backgroundColor: theme.colors.surfaceLow,
    borderWidth: 1,
    borderColor: theme.colors.surfaceVariant,
    alignItems: "center",
    gap: 4
  },
  statLabel: {
    fontSize: 11,
    fontWeight: "900",
    letterSpacing: 1.2,
    color: theme.colors.orange
  },
  statValue: {
    fontSize: 18,
    fontWeight: "900",
    color: theme.colors.onSurface
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "900",
    color: theme.colors.onSurface
  },
  sectionSubtitle: {
    fontSize: 14,
    color: theme.colors.onSurfaceVariant
  },
  addVehicle: {
    backgroundColor: theme.colors.orange,
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 10
  },
  addVehicleText: {
    color: "#fff",
    fontWeight: "900"
  },
  vehicleCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: theme.colors.surfaceVariant,
    overflow: "hidden"
  },
  vehicleImage: {
    height: 140,
    backgroundColor: theme.colors.surfaceDim,
    padding: 12
  },
  vehicleBody: {
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 10
  },
  vehicleName: {
    fontSize: 18,
    fontWeight: "900",
    color: theme.colors.onSurface
  },
  vehicleMeta: {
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
  plateChipText: {
    fontWeight: "900",
    color: theme.colors.onSurfaceVariant
  },
  vehicleDetail: {
    color: theme.colors.outline,
    fontWeight: "700"
  },
  vehicleActions: {
    flexDirection: "row",
    gap: 6
  },
  favRow: {
    flexDirection: "row",
    gap: 14,
    paddingVertical: 10
  },
  favCard: {
    width: 240,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: theme.colors.surfaceVariant,
    overflow: "hidden",
    backgroundColor: theme.colors.surface
  },
  favImage: {
    height: 90,
    backgroundColor: theme.colors.surfaceDim
  },
  favBody: {
    padding: 14,
    gap: 8
  },
  favTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10
  },
  favTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: "900",
    color: theme.colors.onSurface
  },
  favSub: {
    color: theme.colors.onSurfaceVariant,
    fontWeight: "700"
  },
  favBadges: {
    flexDirection: "row",
    gap: 8
  }
});
