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

type Props = NativeStackScreenProps<AuthStackParamList, "Register">;

export function RegisterScreen({ navigation }: Props) {
  const { signUp } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const submit = () => {
    if (password !== confirm) {
      Alert.alert("Cadastro", "As senhas não conferem.");
      return;
    }
    try {
      signUp({ name, email, password });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Não foi possível cadastrar.";
      Alert.alert("Cadastro", message);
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
            <Text style={styles.heroTitle}>Criar conta</Text>
            <Text style={styles.heroSub}>
              Cadastre-se para solicitar serviços e acompanhar entregas.
            </Text>
          </View>

          <View style={styles.card}>
            <View style={{ gap: 14 }}>
              <View style={{ gap: 8 }}>
                <Text style={styles.label}>Nome</Text>
                <View style={styles.inputRow}>
                  <Icon name="person-outline" size={20} color={theme.colors.outline} />
                  <TextInput
                    value={name}
                    onChangeText={setName}
                    placeholder="Seu nome"
                    placeholderTextColor={theme.colors.outline}
                    autoCapitalize="words"
                    style={styles.input}
                  />
                </View>
              </View>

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
                    placeholder="Mínimo 6 caracteres"
                    placeholderTextColor={theme.colors.outline}
                    secureTextEntry
                    style={styles.input}
                  />
                </View>
              </View>

              <View style={{ gap: 8 }}>
                <Text style={styles.label}>Confirmar senha</Text>
                <View style={styles.inputRow}>
                  <Icon name="lock-outline" size={20} color={theme.colors.outline} />
                  <TextInput
                    value={confirm}
                    onChangeText={setConfirm}
                    placeholder="Repita a senha"
                    placeholderTextColor={theme.colors.outline}
                    secureTextEntry
                    style={styles.input}
                  />
                </View>
              </View>
            </View>

            <PrimaryButton label="CADASTRAR" onPress={submit} style={{ marginTop: 18 }} />

            <Text style={styles.terms}>
              Ao continuar, você concorda com nossos termos de serviço (mock).
            </Text>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Já tem conta?</Text>
            <Pressable onPress={() => navigation.goBack()}>
              <Text style={styles.footerLink}>Entrar</Text>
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
  terms: {
    textAlign: "center",
    color: theme.colors.outline,
    lineHeight: 20,
    marginTop: 14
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
