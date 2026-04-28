import React, { useMemo, useState } from "react";
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { AppHeader } from "../../components/AppHeader";
import { IconButton } from "../../components/IconButton";
import { PrimaryButton } from "../../components/PrimaryButton";
import { useAuth } from "../../state/auth";
import { theme } from "../../theme/theme";
import type { ProfileStackParamList } from "../../navigation/types";

type Props = NativeStackScreenProps<ProfileStackParamList, "EditProfile">;

export function EditProfileScreen({ navigation }: Props) {
  const { user, updateUser } = useAuth();

  const initial = useMemo(() => {
    return {
      name: user?.name ?? "",
      email: user?.email ?? ""
    };
  }, [user?.email, user?.name]);

  const [name, setName] = useState(initial.name);
  const [email] = useState(initial.email);

  const save = () => {
    const cleanName = name.trim();
    if (!cleanName) {
      Alert.alert("Perfil", "Informe seu nome.");
      return;
    }
    updateUser({ name: cleanName });
    navigation.goBack();
  };

  return (
    <View style={styles.root}>
      <AppHeader
        title="Editar perfil"
        left={<IconButton name="arrow-back" accessibilityLabel="Voltar" onPress={() => navigation.goBack()} />}
      />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.card}>
            <Text style={styles.label}>Nome</Text>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Seu nome"
              placeholderTextColor={theme.colors.outline}
              style={styles.input}
            />

            <Text style={styles.label}>E-mail</Text>
            <TextInput
              value={email}
              editable={false}
              placeholder="email@exemplo.com"
              placeholderTextColor={theme.colors.outline}
              style={[styles.input, { opacity: 0.7 }]}
            />
          </View>

          <PrimaryButton label="Salvar" onPress={save} />
        </ScrollView>
      </KeyboardAvoidingView>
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
  }
});

