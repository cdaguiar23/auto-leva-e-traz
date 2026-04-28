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
import { AppHeader } from "../../components/AppHeader";
import { Icon } from "../../components/Icon";
import { IconButton } from "../../components/IconButton";
import { PrimaryButton } from "../../components/PrimaryButton";
import { PaymentMethod, useBooking } from "../../state/booking";
import { theme } from "../../theme/theme";
import { formatBRL } from "../../utils/format";

type MethodOption = {
  value: PaymentMethod;
  label: string;
  icon: React.ComponentProps<typeof Icon>["name"];
};

const METHODS: MethodOption[] = [
  { value: "CREDIT_CARD", label: "Cartão de Crédito", icon: "credit-card" },
  { value: "DEBIT_CARD", label: "Cartão de Débito", icon: "credit-card" },
  { value: "PIX", label: "Pix", icon: "qr-code-2" },
  { value: "APPLE_PAY", label: "Apple Pay", icon: "branding-watermark" }
];

export function PaymentScreen({
  onBack,
  onConfirm
}: {
  onBack: () => void;
  onConfirm: () => void;
}) {
  const { booking, pricing, setPaymentMethod, markPaidNow } = useBooking();
const [cardNumber, setCardNumber] = useState("");
const [cardExpiry, setCardExpiry] = useState("");
const [cardCvv, setCardCvv] = useState("");
const [pixKey, setPixKey] = useState("");

const formatCardNumber = (value: string): string => {
  const clean = value.replace(/\s/g, "");
  return clean.replace(/(\d{4})(?=\d)/g, "$1 ");
};

  const confirm = () => {
    if (booking.paymentMethod === "CREDIT_CARD" || booking.paymentMethod === "DEBIT_CARD") {
      const cleanNumber = cardNumber.replace(/\s/g, "");
      if (cleanNumber.length < 13) {
        Alert.alert("Pagamento", "Informe um número de cartão válido.");
        return;
      }
      if (!/^\d{2}\/\d{2}$/.test(cardExpiry)) {
        Alert.alert("Pagamento", "Informe a validade no formato MM/AA.");
        return;
      }
      if (cardCvv.length < 3) {
        Alert.alert("Pagamento", "Informe o CVV.");
        return;
      }
    } else if (booking.paymentMethod === "PIX") {
      const cleanPix = pixKey.trim();
      if (cleanPix.length < 5) {
        Alert.alert("Pagamento", "Informe uma chave Pix válida.");
        return;
      }
    }

    markPaidNow();
    onConfirm();
  };

  return (
    <View style={styles.root}>
      <AppHeader
        title="Pagamento"
        left={
          <IconButton name="arrow-back" accessibilityLabel="Voltar" onPress={onBack} />
        }
        right={
          <View style={styles.avatar}>
            <Icon name="person" size={18} color={theme.colors.onSurfaceVariant} />
          </View>
        }
      />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>Resumo do Pedido</Text>
            <View style={{ gap: 10 }}>
              <View style={styles.row}>
                <Text style={styles.muted}>Serviço de Frete</Text>
                <Text style={styles.mono}>{formatBRL(pricing.service)}</Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.muted}>Taxa de Operação</Text>
                <Text style={styles.mono}>{formatBRL(pricing.fee)}</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.row}>
                <Text style={styles.totalLabel}>Total</Text>
                <Text style={styles.totalValue}>{formatBRL(pricing.total)}</Text>
              </View>
            </View>
          </View>

          <View style={{ gap: 12 }}>
            <Text style={styles.sectionTitle}>Método de Pagamento</Text>
            <View style={styles.methods}>
              {METHODS.map((m) => {
                const selected = booking.paymentMethod === m.value;
                return (
                  <Pressable
                    key={m.value}
                    onPress={() => setPaymentMethod(m.value)}
                    style={({ pressed }) => [
                      styles.method,
                      selected && styles.methodSelected,
                      pressed && { opacity: 0.9 }
                    ]}
                  >
                    <View style={styles.methodIcon}>
                      <Icon
                        name={m.icon}
                        size={28}
                        color={selected ? theme.colors.orange : theme.colors.onSurfaceVariant}
                      />
                    </View>
                    <Text style={styles.methodLabel}>{m.label}</Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          <View style={styles.formCard}>
            {booking.paymentMethod === "CREDIT_CARD" || booking.paymentMethod === "DEBIT_CARD" ? (
              <>
                <View style={{ gap: 8 }}>
                  <Text style={styles.label}>Número do Cartão</Text>
                  <View style={styles.inputRow}>
                    <TextInput
                      value={cardNumber}
                      onChangeText={(text) => setCardNumber(formatCardNumber(text))}
                      placeholder="0000 0000 0000 0000"
                      placeholderTextColor={theme.colors.outline}
                      keyboardType="number-pad"
                      style={styles.input}
                      maxLength={19}
                    />
                    <Icon name="lock" size={20} color={theme.colors.outline} />
                  </View>
                </View>

                <View style={styles.formGrid}>
                  <View style={{ flex: 1, gap: 8 }}>
                    <Text style={styles.label}>Validade</Text>
                    <TextInput
                      value={cardExpiry}
                      onChangeText={setCardExpiry}
                      placeholder="MM/AA"
                      placeholderTextColor={theme.colors.outline}
                      style={styles.inputLine}
                      maxLength={5}
                    />
                  </View>
                  <View style={{ flex: 1, gap: 8 }}>
                    <Text style={styles.label}>CVV</Text>
                    <TextInput
                      value={cardCvv}
                      onChangeText={setCardCvv}
                      placeholder="123"
                      placeholderTextColor={theme.colors.outline}
                      style={styles.inputLine}
                      secureTextEntry
                      keyboardType="number-pad"
                      maxLength={4}
                    />
                  </View>
                </View>
              </>
            ) : booking.paymentMethod === "PIX" ? (
              <View style={styles.altPay}>
                <View style={styles.altPayIcon}>
                  <Icon name="qr-code-2" size={26} color={theme.colors.orange} />
                </View>
                <View style={{ flex: 1, gap: 6 }}>
                  <Text style={styles.altPayTitle}>Pix</Text>
                  <Text style={styles.altPaySub} numberOfLines={1}>
                    Chave Pix
                  </Text>
                  <TextInput
                    value={pixKey}
                    onChangeText={setPixKey}
                    placeholder="mock@levaetraz.com ou chave"
                    placeholderTextColor={theme.colors.outline}
                    style={styles.input}
                    autoCapitalize="none"
                  />
                </View>
                <Pressable
                  onPress={() => {
                    Alert.alert("Pix", pixKey ? "Chave copiada (mock)." : "Adicione uma chave primeiro.");
                  }}
                  style={({ pressed }) => [styles.copyBtn, pressed && { opacity: 0.85 }]}
                >
                  <Text style={styles.copyBtnText}>Copiar</Text>
                </Pressable>
              </View>
            ) : (
              <View style={styles.altPay}>
                <View style={styles.altPayIcon}>
                  <Icon name="branding-watermark" size={26} color={theme.colors.orange} />
                </View>
                <View style={{ flex: 1, gap: 6 }}>
                  <Text style={styles.altPayTitle}>Apple Pay</Text>
                  <Text style={styles.altPaySub}>
                    Você será solicitado a confirmar no Apple Pay.
                  </Text>
                </View>
              </View>
            )}
          </View>

          <PrimaryButton label="Confirmar Pagamento" onPress={confirm} />

          <Text style={styles.footer}>
            Pagamento seguro processado pela Leva &amp; Traz Auto.{"\n"}Ao confirmar,
            você concorda com nossos termos de serviço.
          </Text>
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
    paddingBottom: 80,
    gap: 16
  },
  summaryCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: theme.colors.surfaceVariant,
    padding: 16
  },
  summaryTitle: {
    fontSize: 22,
    fontWeight: "900",
    color: theme.colors.onSurface,
    marginBottom: 10
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12
  },
  muted: {
    color: theme.colors.onSurfaceVariant,
    fontWeight: "700"
  },
  mono: {
    fontWeight: "900",
    color: theme.colors.onSurface
  },
  divider: {
    height: 1,
    backgroundColor: theme.colors.surfaceVariant,
    marginTop: 2
  },
  totalLabel: {
    fontSize: 20,
    fontWeight: "900",
    color: theme.colors.onSurface
  },
  totalValue: {
    fontSize: 34,
    fontWeight: "900",
    color: theme.colors.orange
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "900",
    color: theme.colors.onSurface
  },
  methods: {
    gap: 12
  },
  method: {
    backgroundColor: theme.colors.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: theme.colors.surfaceVariant,
    paddingVertical: 18,
    paddingHorizontal: 16,
    alignItems: "center",
    justifyContent: "center",
    gap: 12
  },
  methodSelected: {
    borderColor: theme.colors.orange,
    backgroundColor: "rgba(234, 88, 12, 0.06)"
  },
  methodIcon: {
    width: 56,
    height: 56,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.surfaceLow,
    borderWidth: 1,
    borderColor: theme.colors.surfaceVariant,
    alignItems: "center",
    justifyContent: "center"
  },
  methodLabel: {
    fontWeight: "900",
    fontSize: 16,
    color: theme.colors.onSurface
  },
  formCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: theme.colors.surfaceVariant,
    padding: 16,
    gap: 14
  },
  label: {
    fontWeight: "900",
    color: theme.colors.onSurfaceVariant
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.surfaceVariant,
    paddingVertical: 10
  },
  input: {
    flex: 1,
    fontWeight: "900",
    color: theme.colors.onSurface
  },
  formGrid: {
    flexDirection: "row",
    gap: 12
  },
  inputLine: {
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.surfaceVariant,
    paddingVertical: 10,
    fontWeight: "900",
    color: theme.colors.onSurface
  },
  altPay: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12
  },
  altPayIcon: {
    width: 52,
    height: 52,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.surfaceLow,
    borderWidth: 1,
    borderColor: theme.colors.surfaceVariant,
    alignItems: "center",
    justifyContent: "center"
  },
  altPayTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: theme.colors.onSurface
  },
  altPaySub: {
    color: theme.colors.onSurfaceVariant,
    fontWeight: "700"
  },
  copyBtn: {
    backgroundColor: theme.colors.primary,
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 14
  },
  copyBtnText: {
    color: "#fff",
    fontWeight: "900"
  },
  footer: {
    textAlign: "center",
    color: theme.colors.outline,
    lineHeight: 20,
    paddingHorizontal: 10
  }
});
