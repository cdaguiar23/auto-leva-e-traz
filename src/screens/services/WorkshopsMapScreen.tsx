import React, { useEffect, useMemo, useState } from "react";
import * as Location from 'expo-location';
import { Platform, StyleSheet, Text, View } from "react-native";
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";
import { AppHeader } from "../../components/AppHeader";
import { IconButton } from "../../components/IconButton";
import { PrimaryButton } from "../../components/PrimaryButton";
import { useBooking } from "../../state/booking";
import { useWorkshops } from "../../state/workshops";
import { theme } from "../../theme/theme";

function computeRegion(points: { latitude: number; longitude: number }[]) {
  if (points.length === 0) {
    return {
      latitude: -23.55052,
      longitude: -46.633308,
      latitudeDelta: 0.08,
      longitudeDelta: 0.08
    };
  }

  const minLat = Math.min(...points.map((p) => p.latitude));
  const maxLat = Math.max(...points.map((p) => p.latitude));
  const minLng = Math.min(...points.map((p) => p.longitude));
  const maxLng = Math.max(...points.map((p) => p.longitude));

  const latitude = (minLat + maxLat) / 2;
  const longitude = (minLng + maxLng) / 2;

  const latitudeDelta = Math.max(0.02, (maxLat - minLat) * 1.8);
  const longitudeDelta = Math.max(0.02, (maxLng - minLng) * 1.8);

  return { latitude, longitude, latitudeDelta, longitudeDelta };
}

export function WorkshopsMapScreen({
  onBack,
  onAddWorkshop,
  onSelectWorkshop
}: {
  onBack: () => void;
  onAddWorkshop: () => void;
  onSelectWorkshop: () => void;
}) {
  const { workshops } = useWorkshops();
  const { booking, setWorkshopId } = useBooking();
  const [selectedId, setSelectedId] = useState<string | null>(booking.workshopId);
  const [userLocation, setUserLocation] = useState<Location.LocationObject | null>(null);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        console.log('Permission denied');
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      setUserLocation(location);
    })();
  }, []);

  const region = useMemo(() => {
    const points = [...workshops.map((w) => w.location)];
    if (userLocation?.coords) {
      points.push({
        latitude: userLocation.coords.latitude,
        longitude: userLocation.coords.longitude
      });
    }
    return computeRegion(points);
  }, [workshops, userLocation]);

  const selected = useMemo(
    () => workshops.find((w) => w.id === selectedId) ?? null,
    [selectedId, workshops]
  );

  const chooseSelected = () => {
    if (!selected) return;
    setWorkshopId(selected.id);
    onSelectWorkshop();
  };

  return (
    <View style={styles.root}>
      <AppHeader
        title="Mapa de Oficinas"
        left={<IconButton name="arrow-back" accessibilityLabel="Voltar" onPress={onBack} />}
        right={<IconButton name="add" accessibilityLabel="Cadastrar oficina" onPress={onAddWorkshop} />}
      />

      <View style={styles.mapWrap}>
        <MapView
          provider={Platform.OS === "android" ? PROVIDER_GOOGLE : undefined}
          style={StyleSheet.absoluteFill}
          initialRegion={region}
          showsUserLocation={true}
        >
          {workshops.map((w) => (
            <Marker
              key={w.id}
              coordinate={w.location}
              title={w.name}
              description={w.address}
              pinColor={w.id === selectedId ? theme.colors.orange : "red"}
              onPress={() => {
                setSelectedId(w.id);
                setWorkshopId(w.id);
              }}
            />
          ))}
          {userLocation && (
            <Marker
              coordinate={{
                latitude: userLocation.coords.latitude,
                longitude: userLocation.coords.longitude
              }}
              title="Sua localização"
              pinColor="blue"
            />
          )}
        </MapView>

        {selected ? (
          <View style={styles.card}>
            <Text style={styles.cardTitle} numberOfLines={1}>
              {selected.name}
            </Text>
            <Text style={styles.cardSub} numberOfLines={2}>
              {selected.address}
            </Text>
            <PrimaryButton label="Selecionar oficina" onPress={chooseSelected} />
          </View>
        ) : (
          <View style={styles.hint}>
            <Text style={styles.hintText}>Toque em um marcador para ver detalhes.</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: theme.colors.background
  },
  mapWrap: {
    flex: 1
  },
  hint: {
    position: "absolute",
    left: theme.spacing.container,
    right: theme.spacing.container,
    bottom: theme.spacing.container,
    backgroundColor: "rgba(255,255,255,0.92)",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: theme.colors.surfaceVariant,
    padding: 14
  },
  hintText: {
    textAlign: "center",
    color: theme.colors.onSurfaceVariant,
    fontWeight: "800"
  },
  card: {
    position: "absolute",
    left: theme.spacing.container,
    right: theme.spacing.container,
    bottom: theme.spacing.container,
    backgroundColor: "rgba(255,255,255,0.96)",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: theme.colors.surfaceVariant,
    padding: 14,
    gap: 10
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: theme.colors.onSurface
  },
  cardSub: {
    color: theme.colors.onSurfaceVariant,
    fontWeight: "700",
    lineHeight: 20
  }
});

