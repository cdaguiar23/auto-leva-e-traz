import React from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View
} from "react-native";
import { AppHeader } from "../components/AppHeader";
import { Icon } from "../components/Icon";
import { IconButton } from "../components/IconButton";
import { recentPlaces } from "../data/mock";
import { theme } from "../theme/theme";

type Category = {
  key: string;
  label: string;
  icon: React.ComponentProps<typeof Icon>["name"];
  tint: string;
  color: string;
};

const CATEGORIES: Category[] = [
  {
    key: "revisao",
    label: "Revisão",
    icon: "build",
    tint: "rgba(234, 88, 12, 0.10)",
    color: theme.colors.orange
  },
  {
    key: "funilaria",
    label: "Funilaria",
    icon: "car-repair",
    tint: "rgba(37, 99, 235, 0.10)",
    color: theme.colors.blue
  },
  {
    key: "oleo",
    label: "Troca de Óleo",
    icon: "opacity",
    tint: "rgba(22, 163, 74, 0.10)",
    color: theme.colors.green
  },
  {
    key: "lavagem",
    label: "Lavagem",
    icon: "local-car-wash",
    tint: "rgba(81, 96, 114, 0.10)",
    color: theme.colors.secondary
  }
];

export function ExploreScreen({
  onGoServices,
  onGoProfile
}: {
  onGoServices: () => void;
  onGoProfile: () => void;
}) {
  return (
    <View style={styles.root}>
      <AppHeader
        title="Leva & Traz Auto"
        left={
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Abrir perfil"
            onPress={onGoProfile}
            style={({ pressed }) => [styles.avatar, pressed && { opacity: 0.85 }]}
          >
            <Icon name="person" size={18} color={theme.colors.onSurfaceVariant} />
          </Pressable>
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
        <View style={styles.mapOverlay} />
        {Array.from({ length: 6 }).map((_, index) => (
          <View key={`v-${index}`} style={[styles.gridV, { left: `${index * 20}%` }]} />
        ))}
        {Array.from({ length: 6 }).map((_, index) => (
          <View key={`h-${index}`} style={[styles.gridH, { top: `${index * 20}%` }]} />
        ))}

        <View style={[styles.marker, { top: "28%", left: "20%" }]}>
          <View style={[styles.markerInner, { backgroundColor: theme.colors.primary }]}>
            <Icon name="local-shipping" size={18} color="#fff" />
          </View>
        </View>
        <View style={[styles.marker, { top: "46%", left: "68%" }]}>
          <View style={[styles.markerInner, { backgroundColor: theme.colors.secondary }]}>
            <Icon name="directions-car" size={18} color="#fff" />
          </View>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Novo serviço"
          onPress={onGoServices}
          style={({ pressed }) => [styles.fab, pressed && { opacity: 0.85 }]}
        >
          <Icon name="add" size={26} color="#fff" />
        </Pressable>
      </View>

      <View style={styles.sheet}>
        <ScrollView
          contentContainerStyle={styles.sheetContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.handle} />

          <View style={{ gap: 6 }}>
            <Text style={styles.h2}>Para onde vamos levar seu carro?</Text>
            <Text style={styles.sub}>
              Selecione um destino ou serviço especializado.
            </Text>
          </View>

          <View style={styles.search}>
            <Icon name="search" size={20} color={theme.colors.outline} />
            <TextInput
              placeholder="Buscar oficina, concessionária ou destino..."
              placeholderTextColor={theme.colors.outline}
              style={styles.searchInput}
            />
          </View>

          <View style={styles.grid}>
            {CATEGORIES.map((c) => (
              <Pressable
                key={c.key}
                onPress={onGoServices}
                style={({ pressed }) => [styles.category, pressed && { opacity: 0.85 }]}
              >
                <View style={[styles.categoryIcon, { backgroundColor: c.tint }]}>
                  <Icon name={c.icon} size={22} color={c.color} />
                </View>
                <Text style={styles.categoryLabel}>{c.label}</Text>
              </Pressable>
            ))}
          </View>

          <View style={{ gap: 14 }}>
            <View style={styles.recentsHeader}>
              <Icon name="history" size={20} color={theme.colors.onSurfaceVariant} />
              <Text style={styles.recentsTitle}>Recentes</Text>
            </View>

            {recentPlaces.map((p) => (
              <Pressable
                key={p.id}
                onPress={onGoServices}
                style={({ pressed }) => [styles.recentItem, pressed && { opacity: 0.85 }]}
              >
                <View style={styles.recentIcon}>
                  <Icon name="place" size={18} color={theme.colors.outline} />
                </View>
                <View style={{ flex: 1, gap: 2 }}>
                  <Text style={styles.recentName}>{p.name}</Text>
                  <Text style={styles.recentAddress}>{p.address}</Text>
                </View>
              </Pressable>
            ))}
          </View>
        </ScrollView>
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
    height: 260,
    backgroundColor: theme.colors.surfaceDim
  },
  mapOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(255,255,255,0.20)"
  },
  gridV: {
    position: "absolute",
    top: 0,
    bottom: 0,
    width: 1,
    backgroundColor: "rgba(255,255,255,0.30)"
  },
  gridH: {
    position: "absolute",
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: "rgba(255,255,255,0.30)"
  },
  marker: {
    position: "absolute",
    padding: 4,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.surfaceVariant
  },
  markerInner: {
    width: 34,
    height: 34,
    borderRadius: theme.radius.full,
    alignItems: "center",
    justifyContent: "center"
  },
  fab: {
    position: "absolute",
    right: theme.spacing.container,
    bottom: theme.spacing.lg,
    width: 56,
    height: 56,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.orange,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#0f172a",
    shadowOpacity: 0.18,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 6
  },
  sheet: {
    flex: 1,
    backgroundColor: theme.colors.surface,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    borderTopWidth: 1,
    borderTopColor: theme.colors.surfaceVariant,
    marginTop: -22
  },
  sheetContent: {
    paddingHorizontal: theme.spacing.container,
    paddingTop: 12,
    paddingBottom: 140,
    gap: 22
  },
  handle: {
    width: 64,
    height: 6,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.surfaceVariant,
    alignSelf: "center",
    marginTop: 2
  },
  h2: {
    fontSize: 30,
    fontWeight: "900",
    color: theme.colors.onSurface,
    letterSpacing: -0.8
  },
  sub: {
    fontSize: 16,
    color: theme.colors.onSurfaceVariant
  },
  search: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: theme.colors.surfaceLow,
    borderWidth: 1,
    borderColor: theme.colors.surfaceVariant,
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 12
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: theme.colors.onSurface
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 14
  },
  category: {
    width: "47%",
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.surfaceVariant,
    borderRadius: 18,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    shadowColor: "#0f172a",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 1
  },
  categoryIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center"
  },
  categoryLabel: {
    fontSize: 16,
    fontWeight: "800",
    color: theme.colors.onSurface
  },
  recentsHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10
  },
  recentsTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: theme.colors.onSurfaceVariant
  },
  recentItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12
  },
  recentIcon: {
    width: 34,
    height: 34,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.surfaceLow,
    borderWidth: 1,
    borderColor: theme.colors.surfaceVariant,
    alignItems: "center",
    justifyContent: "center"
  },
  recentName: {
    fontSize: 18,
    fontWeight: "900",
    color: theme.colors.onSurface
  },
  recentAddress: {
    fontSize: 14,
    color: theme.colors.outline
  }
});
