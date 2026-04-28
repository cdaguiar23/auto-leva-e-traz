import React, { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View
} from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { SafeAreaView } from "react-native-safe-area-context";
import { Icon } from "../../components/Icon";
import { PrimaryButton } from "../../components/PrimaryButton";
import { useAuth } from "../../state/auth";
import { theme } from "../../theme/theme";
import type { AuthStackParamList } from "../../navigation/types";

type Props = NativeStackScreenProps<AuthStackParamList, "Login">;

export function LoginScreen({ navigation }: Props) {
  const { signIn } = useAuth();
  const [email, setEmail] = useState("ricardo@logistics.pro");
  const [password, setPassword] = useState("123456");

  const submit = () => {
    try {
      signIn({ email, password });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Não foi possível entrar.";
      Alert.alert("Entrar", message);
    }
  };

  return (
    <SafeAreaView edges={["top"]} style={styles.root}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.hero}>
            <View style={styles.logo}>
              <Icon name="local-shipping" size={30} color={theme.colors.onSurface} />
            </View>
            <Text style={styles.brand}>Leva & Traz Auto</Text>
            <Text style={styles.heroTitle}>Bem-vindo de volta</Text>
            <Text style={styles.heroSub}>
              Entre para acompanhar seus serviços e sua frota.
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Login</Text>

            <View style={{ gap: 14 }}>
              <View style={{ gap: 8 }}>
                <Text style={styles.label}>E-mail</Text>
                <View style={styles.inputRow}>
                  <Icon name="mail-outline" size={20} color={theme.colors.outline} />
                  <TextInput
                    value={email}
                    onChangeText={setEmail}
                    placeholder="seuemail@exemplo.com"
                    placeholderTextColor={theme.colors.outline}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    style={styles.input}
                  />
                </View>
              </View>

              <View style={{ gap: 8 }}>
                <Text style={styles.label}>Senha</Text>
                <View style={styles.inputRow}>
                  <Icon name="lock-outline" size={20} color={theme.colors.outline} />
                  <TextInput
                    value={password}
                    onChangeText={setPassword}
                    placeholder="••••••"
                    placeholderTextColor={theme.colors.outline}
                    secureTextEntry
                    style={styles.input}
                  />
                </View>
              </View>
            </View>

            <PrimaryButton label="ENTRAR" onPress={submit} style={{ marginTop: 18 }} />

            <Pressable onPress={() => Alert.alert("Recuperar senha", "Fluxo mock.")}>
              <Text style={styles.forgot}>Esqueci minha senha</Text>
            </Pressable>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Ainda não tem conta?</Text>
            <Pressable onPress={() => navigation.navigate("Register")}>
              <Text style={styles.footerLink}>Criar cadastro</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: theme.colors.background
  },
  content: {
    padding: theme.spacing.container,
    paddingBottom: 40,
    gap: 18
  },
  hero: {
    paddingTop: 28,
    gap: 8
  },
  logo: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.surfaceVariant,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#0f172a",
    shadowOpacity: 0.08,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 10 },
    elevation: 3
  },
  brand: {
    fontSize: 18,
    fontWeight: "900",
    color: theme.colors.onSurface,
    letterSpacing: -0.3
  },
  heroTitle: {
    fontSize: 34,
    fontWeight: "900",
    color: theme.colors.onSurface,
    letterSpacing: -1
  },
  heroSub: {
    fontSize: 16,
    color: theme.colors.onSurfaceVariant,
    lineHeight: 22
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: theme.colors.surfaceVariant,
    padding: 18,
    gap: 12
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: "900",
    color: theme.colors.onSurface
  },
  label: {
    fontWeight: "900",
    color: theme.colors.onSurfaceVariant
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: theme.colors.surfaceLow,
    borderWidth: 1,
    borderColor: theme.colors.surfaceVariant,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 12
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: theme.colors.onSurface,
    fontWeight: "800"
  },
  forgot: {
    textAlign: "center",
    marginTop: 16,
    fontWeight: "900",
    color: theme.colors.orange
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 6
  },
  footerText: {
    color: theme.colors.onSurfaceVariant,
    fontWeight: "700"
  },
  footerLink: {
    color: theme.colors.onSurface,
    fontWeight: "900",
    textDecorationLine: "underline"
  }
});
