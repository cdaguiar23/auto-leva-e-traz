import React, { useMemo, useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { AppHeader } from "../../components/AppHeader";
import { IconButton } from "../../components/IconButton";
import { PrimaryButton } from "../../components/PrimaryButton";
import { Pill } from "../../components/Pill";
import type { Vehicle } from "../../data/mock";
import { useVehicles } from "../../state/vehicles";
import { theme } from "../../theme/theme";

type Tag = Vehicle["tag"];

const TAGS: Tag[] = ["ATIVO", "GARAGEM", "MANUTENÇÃO", "OFICINA"];

export function VehicleFormScreen({
  vehicleId,
  onBack,
  onSaved
}: {
  vehicleId?: string;
  onBack: () => void;
  onSaved: (vehicleId: string) => void;
}) {
  const { vehicles, addVehicle, updateVehicle, removeVehicle } = useVehicles();

  const editing = useMemo(
    () => (vehicleId ? vehicles.find((v) => v.id === vehicleId) ?? null : null),
    [vehicleId, vehicles]
  );

  const [name, setName] = useState(editing?.name ?? "");
  const [plate, setPlate] = useState(editing?.plate ?? "");
  const [details, setDetails] = useState(editing?.details ?? "");
  const [tag, setTag] = useState<Tag>(editing?.tag ?? "GARAGEM");
  const [loading, setLoading] = useState(false);

  const title = editing ? "Editar veículo" : "Novo veículo";

  const save = async () => {
    const cleanName = name.trim();
    const cleanPlate = plate.trim().toUpperCase();
    const cleanDetails = details.trim();

    if (!cleanName) {
      Alert.alert(title, "Informe o nome do veículo.");
      return;
    }
    if (!cleanPlate) {
      Alert.alert(title, "Informe a placa.");
      return;
    }
    if (!cleanDetails) {
      Alert.alert(title, "Informe os detalhes.");
      return;
    }

    setLoading(true);
    try {
      if (editing) {
        await updateVehicle({
          ...editing,
          name: cleanName,
          plate: cleanPlate,
          details: cleanDetails,
          tag
        });
        onSaved(editing.id);
        return;
      }

      const id = await addVehicle({
        name: cleanName,
        plate: cleanPlate,
        details: cleanDetails,
        tag
      });
      onSaved(id);
    } finally {
      setLoading(false);
    }
  };

  const confirmRemove = async () => {
    if (!editing) return;
    Alert.alert("Excluir veículo", "Tem certeza que deseja excluir este veículo?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Excluir",
        style: "destructive",
        onPress: async () => {
          await removeVehicle(editing.id);
          onBack();
        }
      }
    ]);
  };

  return (
    <View style={styles.root}>
      <AppHeader
        title={title}
        left={<IconButton name="arrow-back" accessibilityLabel="Voltar" onPress={onBack} />}
        right={
          editing ? (
            <IconButton name="delete" accessibilityLabel="Excluir veículo" onPress={confirmRemove} />
          ) : undefined
        }
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <Text style={styles.label}>Nome</Text>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Ex: Honda Civic"
            placeholderTextColor={theme.colors.outline}
            style={styles.input}
          />

          <Text style={styles.label}>Placa</Text>
          <TextInput
            value={plate}
            onChangeText={setPlate}
            placeholder="ABC-1234"
            placeholderTextColor={theme.colors.outline}
            autoCapitalize="characters"
            style={styles.input}
          />

          <Text style={styles.label}>Detalhes</Text>
          <TextInput
            value={details}
            onChangeText={setDetails}
            placeholder="Ex: Sedan • Particular"
            placeholderTextColor={theme.colors.outline}
            style={styles.input}
          />

          <Text style={styles.label}>Status</Text>
          <View style={styles.tags}>
            {TAGS.map((t) => {
              const active = t === tag;
              let tone: "success" | "neutral" | "warning" | "danger" = "neutral";
              if (t === "ATIVO") tone = "success";
              else if (t === "MANUTENÇÃO" || t === "OFICINA") tone = "warning";
              
              return (
                <Pressable
                  key={t}
                  onPress={() => setTag(t)}
                  style={({ pressed }) => [styles.tagBtn, pressed && { opacity: 0.85 }]}
                >
                  <View style={[styles.tagPill, active && styles.tagPillActive]}>
                    <Pill text={t} tone={tone} />
                  </View>
                </Pressable>
              );
            })}
          </View>
        </View>

        <PrimaryButton label={editing ? "Salvar" : "Adicionar"} onPress={save} loading={loading} />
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
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: theme.colors.surfaceVariant,
    padding: 16,
    gap: 10
  },
  label: {
    fontWeight: "900",
    color: theme.colors.onSurfaceVariant
  },
  input: {
    backgroundColor: theme.colors.surfaceLow,
    borderWidth: 1,
    borderColor: theme.colors.surfaceVariant,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: theme.colors.onSurface,
    fontWeight: "800"
  },
  tags: {
    flexDirection: "row",
    gap: 12,
    flexWrap: "wrap"
  },
  tagBtn: {
    borderRadius: 9999
  },
  tagPill: {
    padding: 6,
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: theme.colors.surfaceVariant,
    backgroundColor: theme.colors.surface
  },
  tagPillActive: {
    borderColor: "rgba(234, 88, 12, 0.45)",
    backgroundColor: "rgba(234, 88, 12, 0.06)"
  }
});

