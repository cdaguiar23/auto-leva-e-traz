import React, { useMemo, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View
} from "react-native";
import { AppHeader } from "../../components/AppHeader";
import { Icon } from "../../components/Icon";
import { IconButton } from "../../components/IconButton";
import { Pill } from "../../components/Pill";
import { useBooking } from "../../state/booking";
import { useWorkshops } from "../../state/workshops";
import { theme } from "../../theme/theme";
import { formatKm } from "../../utils/format";

type Filter = "Todas" | "Motor" | "Pneus" | "Elétrica" | "Lavação";

export function WorkshopsScreen({
  onSelectWorkshop,
  onAddWorkshop,
  onOpenMap,
  onEditWorkshop
}: {
  onSelectWorkshop: () => void;
  onAddWorkshop: () => void;
  onOpenMap: () => void;
  onEditWorkshop: (id: string) => void;
}) {
  const { setWorkshopId } = useBooking();
  const { workshops } = useWorkshops();
  const [filter, setFilter] = useState<Filter>("Todas");
  const [query, setQuery] = useState("");

  const visibleWorkshops = useMemo(() => {
    const q = query.trim().toLowerCase();
    const byCategory = filter === "Todas" ? workshops : workshops.filter((w) => w.category === filter);
    if (!q) return byCategory;
    return byCategory.filter((w) => {
      const hay = `${w.name} ${w.specialty}`.toLowerCase();
      return hay.includes(q);
    });
  }, [filter, query, workshops]);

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
            <IconButton name="map" accessibilityLabel="Abrir mapa" onPress={onOpenMap} />
            <IconButton name="add" accessibilityLabel="Cadastrar oficina" onPress={onAddWorkshop} />
          </>
        }
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Pill text="Operacional" tone="warning" />

        <View style={{ gap: 6 }}>
          <Text style={styles.h1}>Escolha a Oficina</Text>
          <Text style={styles.sub}>
            Selecione uma oficina credenciada para manutenção da frota.
          </Text>
        </View>

        <View style={styles.search}>
          <Icon name="search" size={20} color={theme.colors.outline} />
          <TextInput
            placeholder="Buscar oficina específica..."
            placeholderTextColor={theme.colors.outline}
            style={styles.searchInput}
            value={query}
            onChangeText={setQuery}
          />
        </View>

        <View style={styles.chips}>
          {(["Todas", "Motor", "Pneus", "Elétrica", "Lavação"] as const).map((f) => {
            const active = f === filter;
            return (
              <Pressable
                key={f}
                onPress={() => setFilter(f)}
                style={({ pressed }) => [
                  styles.chip,
                  active && styles.chipActive,
                  pressed && { opacity: 0.85 }
                ]}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]}>
                  {f}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={styles.sectionTitle}>Mecânicas Credenciadas</Text>

        {visibleWorkshops.length === 0 ? (
          <View style={styles.empty}>
            <Icon name="search-off" size={28} color={theme.colors.outline} />
            <Text style={styles.emptyTitle}>Nada por aqui</Text>
            <Text style={styles.emptySub}>
              Tente buscar por outro nome ou altere os filtros.
            </Text>
          </View>
        ) : (
          <View style={{ gap: 14 }}>
            {visibleWorkshops.map((w) => {
              const isPremium = w.badge === "PREMIUM";
              const isHighlight = w.badge === "DESTAQUE";
              const borderColor = isPremium
                ? theme.colors.green
                : isHighlight
                  ? theme.colors.orange
                  : theme.colors.surfaceVariant;
              return (
                <View key={w.id} style={[styles.card, { borderLeftColor: borderColor }]}>
                  {isPremium ? <View style={styles.cardImage} /> : null}
                  <View style={styles.cardBody}>
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
                      <Text style={styles.cardTitle} numberOfLines={2}>
                        {w.name}
                      </Text>
                      {w.badge ? <Pill text={w.badge} tone="neutral" /> : null}
                    </View>
                    <Text style={styles.cardSub} numberOfLines={1}>
                      {w.specialty}
                    </Text>

                    <View style={styles.cardMeta}>
                      <Icon name="star" size={18} color={theme.colors.orange} />
                      <Text style={styles.cardMetaText}>{w.rating}</Text>
                      <Text style={styles.cardMetaMuted}>|</Text>
                      <Text style={styles.cardMetaMuted}>
                        Distância {formatKm(w.distanceKm)}
                      </Text>
                    </View>

                    <View style={styles.cardActions}>
                      {isPremium || isHighlight ? (
                        <Pressable
                          onPress={() => {
                            setWorkshopId(w.id);
                            onSelectWorkshop();
                          }}
                          style={({ pressed }) => [
                            styles.selectBtn,
                            pressed && { opacity: 0.85 }
                          ]}
                        >
                          <Text style={styles.selectBtnText}>Selecionar</Text>
                        </Pressable>
                      ) : (
                        <Pressable style={styles.detailsBtn} onPress={() => onEditWorkshop(w.id)}>
                          <Text style={styles.detailsBtnText}>Editar</Text>
                        </Pressable>
                      )}
                    </View>
                  </View>
                </View>
              );
            })}
          </View>
        )}

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Ver no mapa interativo"
          onPress={onOpenMap}
          style={({ pressed }) => [styles.mapPreview, pressed && { opacity: 0.9 }]}
        >
          <Text style={styles.mapPreviewText}>Ver no Mapa Interativo</Text>
        </Pressable>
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
    gap: 14
  },
  h1: {
    fontSize: 30,
    fontWeight: "900",
    color: theme.colors.onSurface,
    letterSpacing: -0.8
  },
  sub: {
    fontSize: 14,
    color: theme.colors.onSurfaceVariant
  },
  search: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.surfaceVariant,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 12
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: theme.colors.onSurface
  },
  chips: {
    flexDirection: "row",
    gap: 10,
    flexWrap: "wrap"
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: theme.radius.full,
    borderWidth: 1,
    borderColor: theme.colors.surfaceVariant,
    backgroundColor: theme.colors.surface
  },
  chipActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary
  },
  chipText: {
    fontWeight: "900",
    color: theme.colors.onSurfaceVariant
  },
  chipTextActive: {
    color: "#fff"
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: theme.colors.onSurface,
    marginTop: 6
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: 18,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: theme.colors.surfaceVariant,
    borderLeftWidth: 4
  },
  cardImage: {
    height: 140,
    backgroundColor: theme.colors.surfaceDim
  },
  cardBody: {
    padding: 16,
    gap: 8
  },
  cardTitle: {
    flex: 1,
    fontSize: 20,
    fontWeight: "900",
    color: theme.colors.onSurface
  },
  cardSub: {
    color: theme.colors.onSurfaceVariant,
    fontWeight: "700"
  },
  cardMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6
  },
  cardMetaText: {
    fontWeight: "900",
    color: theme.colors.onSurface
  },
  cardMetaMuted: {
    color: theme.colors.outline,
    fontWeight: "700"
  },
  cardActions: {
    marginTop: 8
  },
  selectBtn: {
    alignSelf: "flex-end",
    backgroundColor: theme.colors.primary,
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 18
  },
  selectBtnText: {
    color: "#fff",
    fontWeight: "900"
  },
  detailsBtn: {
    alignSelf: "stretch",
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.surfaceVariant,
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: "center"
  },
  detailsBtnText: {
    fontWeight: "900",
    color: theme.colors.onSurface
  },
  mapPreview: {
    height: 150,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: theme.colors.surfaceVariant,
    backgroundColor: theme.colors.surfaceDim,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 6
  },
  mapPreviewText: {
    fontWeight: "900",
    fontSize: 16,
    color: theme.colors.onSurface,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 14,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.surfaceVariant
  },
  empty: {
    backgroundColor: theme.colors.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: theme.colors.surfaceVariant,
    padding: 18,
    alignItems: "center",
    gap: 6
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: theme.colors.onSurface
  },
  emptySub: {
    textAlign: "center",
    color: theme.colors.onSurfaceVariant,
    fontWeight: "700"
  }
});
