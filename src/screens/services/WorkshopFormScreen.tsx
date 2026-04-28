import React, { useMemo, useState } from "react";
import { Alert, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";
import { AppHeader } from "../../components/AppHeader";
import { IconButton } from "../../components/IconButton";
import { PrimaryButton } from "../../components/PrimaryButton";
import type { Workshop } from "../../data/mock";
import { useWorkshops } from "../../state/workshops";
import { theme } from "../../theme/theme";

type Category = Workshop["category"];

const CATEGORIES: Category[] = ["Motor", "Pneus", "Elétrica", "Lavação"];

export function WorkshopFormScreen({
  workshopId,
  onBack,
  onSaved
}: {
  workshopId?: string;
  onBack: () => void;
  onSaved: () => void;
}) {
  const { workshops, addWorkshop, updateWorkshop, removeWorkshop } = useWorkshops();

  const editing = useMemo(
    () => (workshopId ? workshops.find((w) => w.id === workshopId) ?? null : null),
    [workshopId, workshops]
  );

  const [name, setName] = useState(editing?.name ?? "");
  const [specialty, setSpecialty] = useState(editing?.specialty ?? "");
  const [address, setAddress] = useState(editing?.address ?? "");
  const [category, setCategory] = useState<Category>(editing?.category ?? "Motor");
  const [location, setLocation] = useState<Workshop["location"]>(
    editing?.location ?? { latitude: -23.55052, longitude: -46.633308 }
  );

  const title = editing ? "Editar oficina" : "Cadastrar oficina";

  const save = () => {
    const cleanName = name.trim();
    const cleanSpecialty = specialty.trim();
    const cleanAddress = address.trim();

    if (!cleanName) {
      Alert.alert(title, "Informe o nome da oficina.");
      return;
    }
    if (!cleanSpecialty) {
      Alert.alert(title, "Informe a especialidade.");
      return;
    }
    if (!cleanAddress) {
      Alert.alert(title, "Informe o endereço.");
      return;
    }

    if (editing) {
      updateWorkshop({
        ...editing,
        name: cleanName,
        specialty: cleanSpecialty,
        address: cleanAddress,
        category,
        location
      });
    } else {
      addWorkshop({
        name: cleanName,
        specialty: cleanSpecialty,
        address: cleanAddress,
        category,
        location
      });
    }

    onSaved();
  };

  const confirmRemove = () => {
    if (!editing) return;
    Alert.alert("Excluir oficina", "Tem certeza que deseja excluir esta oficina?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Excluir",
        style: "destructive",
        onPress: () => {
          removeWorkshop(editing.id);
          onSaved();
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
            <IconButton name="delete" accessibilityLabel="Excluir oficina" onPress={confirmRemove} />
          ) : undefined
        }
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <Text style={styles.label}>Nome</Text>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Ex: TurboTech Especializada"
            placeholderTextColor={theme.colors.outline}
            style={styles.input}
          />

          <Text style={styles.label}>Especialidade</Text>
          <TextInput
            value={specialty}
            onChangeText={setSpecialty}
            placeholder="Ex: Suspensão e Freios"
            placeholderTextColor={theme.colors.outline}
            style={styles.input}
          />

          <Text style={styles.label}>Endereço</Text>
          <TextInput
            value={address}
            onChangeText={setAddress}
            placeholder="Rua / Av, número - Bairro, Cidade"
            placeholderTextColor={theme.colors.outline}
            style={styles.input}
          />

          <Text style={styles.label}>Categoria</Text>
          <View style={styles.chips}>
            {CATEGORIES.map((c) => {
              const active = c === category;
              return (
                <Pressable
                  key={c}
                  onPress={() => setCategory(c)}
                  style={({ pressed }) => [
                    styles.chip,
                    active && styles.chipActive,
                    pressed && { opacity: 0.85 }
                  ]}
                >
                  <Text style={[styles.chipText, active && styles.chipTextActive]}>{c}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={styles.mapCard}>
          <Text style={styles.mapTitle}>Localização</Text>
          <Text style={styles.mapSub}>Toque no mapa para posicionar o marcador.</Text>

          <View style={styles.map}>
            <MapView
              provider={Platform.OS === "android" ? PROVIDER_GOOGLE : undefined}
              style={StyleSheet.absoluteFill}
              initialRegion={{
                latitude: location.latitude,
                longitude: location.longitude,
                latitudeDelta: 0.06,
                longitudeDelta: 0.06
              }}
              onPress={(e) => setLocation(e.nativeEvent.coordinate)}
            >
              <Marker coordinate={location} />
            </MapView>
          </View>

          <Text style={styles.coords}>
            Lat: {location.latitude.toFixed(5)} • Lng: {location.longitude.toFixed(5)}
          </Text>
        </View>

        <PrimaryButton label={editing ? "Salvar alterações" : "Cadastrar"} onPress={save} />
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
  mapCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: theme.colors.surfaceVariant,
    padding: 16,
    gap: 8
  },
  mapTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: theme.colors.onSurface
  },
  mapSub: {
    color: theme.colors.onSurfaceVariant,
    fontWeight: "700"
  },
  map: {
    height: 220,
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: theme.colors.surfaceVariant,
    backgroundColor: theme.colors.surfaceDim
  },
  coords: {
    textAlign: "center",
    color: theme.colors.outline,
    fontWeight: "800"
  }
});

