import React, { useEffect, useState } from "react";
import { View, ActivityIndicator, Text, StyleSheet } from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { AppNavigator } from "./src/navigation/AppNavigator";
import { AuthProvider } from "./src/state/auth";
import { BookingProvider } from "./src/state/booking";
import { VehiclesProvider } from "./src/state/vehicles";
import { WorkshopsProvider } from "./src/state/workshops";
import { theme } from "./src/theme/theme";
import { initDatabase, seedDemoData } from "./src/services/database";

function AppContent() {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function setupDatabase() {
      try {
        // Inicializar o banco de dados SQLite
        await initDatabase();
        
        // Seed de dados de demonstração (para testes)
        await seedDemoData();
        
        setIsLoading(false);
      } catch (err) {
        console.error('Erro ao inicializar banco de dados:', err);
        setError('Erro ao carregar o banco de dados');
        setIsLoading(false);
      }
    }

    setupDatabase();
  }, []);

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text style={styles.loadingText}>Carregando...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  return (
    <AuthProvider>
      <WorkshopsProvider>
        <VehiclesProvider>
          <BookingProvider>
            <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
              <StatusBar style="dark" />
              <AppNavigator />
            </SafeAreaView>
          </BookingProvider>
        </VehiclesProvider>
      </WorkshopsProvider>
    </AuthProvider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.background,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: theme.colors.onSurface,
  },
  errorText: {
    fontSize: 16,
    color: theme.colors.red,
  },
});

export default function App() {
  return (
    <SafeAreaProvider>
      <AppContent />
    </SafeAreaProvider>
  );
}
