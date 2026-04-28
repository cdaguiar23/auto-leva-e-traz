import React, { useMemo } from "react";
import { Pressable, ScrollView, Share, StyleSheet, Text, View } from "react-native";
import { AppHeader } from "../../components/AppHeader";
import { Icon } from "../../components/Icon";
import { IconButton } from "../../components/IconButton";
import { bookingVehicle } from "../../data/mock";
import { useBooking } from "../../state/booking";
import { useWorkshops } from "../../state/workshops";
import { theme } from "../../theme/theme";
import { formatBRL } from "../../utils/format";

function formatServiceType(value: string) {
  if (value === "APENAS_LEVAR") return "Apenas Levar";
  if (value === "APENAS_BUSCAR") return "Apenas Buscar";
  return "Levar e Buscar";
}

function formatPaymentMethod(value: string) {
  if (value === "CREDIT_CARD") return "Cartão";
  if (value === "APPLE_PAY") return "Apple Pay";
  return "Pix";
}

export function ReceiptScreen({ onClose }: { onClose: () => void }) {
  const { booking, pricing, reset } = useBooking();
  const { workshops } = useWorkshops();

  const dateLabel = useMemo(() => {
    const d = booking.createdAt ?? new Date();
    const date = d.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
    const time = d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
    return `${date}, ${time}`;
  }, [booking.createdAt]);

  const workshopName = useMemo(() => {
    const selected = workshops.find((w) => w.id === booking.workshopId);
    return selected?.name ?? "TurboTech Especializada";
  }, [booking.workshopId]);

  const shareReceipt = async () => {
    const text = [
      "Pagamento Confirmado",
      `Pedido: ${booking.orderId}`,
      `Data: ${dateLabel}`,
      `Serviço: ${formatServiceType(booking.serviceType)}`,
      `Veículo: ${bookingVehicle.name} ${bookingVehicle.plate}`,
      `Oficina: ${workshopName}`,
      `Método: ${formatPaymentMethod(booking.paymentMethod)}`,
      `Total: ${formatBRL(pricing.total)}`
    ].join("\n");

    await Share.share({ message: text });
  };

  const close = () => {
    reset();
    onClose();
  };

  return (
    <View style={styles.root}>
      <AppHeader
        title="Leva & Traz Auto"
        left={
          <IconButton name="close" accessibilityLabel="Fechar" onPress={close} />
        }
        right={
          <View style={styles.avatar}>
            <Icon name="person" size={18} color={theme.colors.onSurfaceVariant} />
          </View>
        }
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.check}>
          <Icon name="check-circle" size={38} color={theme.colors.onSurfaceVariant} />
        </View>

        <Text style={styles.h1}>Pagamento{"\n"}Confirmado</Text>
        <Text style={styles.sub}>Sua transação foi processada com sucesso.</Text>

        <View style={styles.card}>
          <View style={styles.cardRowTop}>
            <View style={{ gap: 6 }}>
              <Text style={styles.miniLabel}>NÚMERO DO PEDIDO</Text>
              <Text style={styles.miniValue}>{booking.orderId}</Text>
            </View>
            <View style={{ gap: 6, alignItems: "flex-end" }}>
              <Text style={styles.miniLabel}>DATA E HORA</Text>
              <Text style={styles.miniValue}>{dateLabel}</Text>
            </View>
          </View>

          <View style={styles.detail}>
            <View style={styles.detailIcon}>
              <Icon name="sync-alt" size={20} color={theme.colors.onSurfaceVariant} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.detailLabel}>Serviço</Text>
              <Text style={styles.detailValue}>{formatServiceType(booking.serviceType)}</Text>
            </View>
          </View>

          <View style={styles.detail}>
            <View style={styles.detailIcon}>
              <Icon name="directions-car" size={20} color={theme.colors.onSurfaceVariant} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.detailLabel}>Veículo</Text>
              <Text style={styles.detailValue}>
                {bookingVehicle.name} {bookingVehicle.plate}
              </Text>
            </View>
          </View>

          <View style={styles.detail}>
            <View style={styles.detailIcon}>
              <Icon name="build" size={20} color={theme.colors.onSurfaceVariant} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.detailLabel}>Oficina</Text>
              <Text style={styles.detailValue}>{workshopName}</Text>
            </View>
          </View>

          <View style={styles.sep} />

          <View style={styles.payRow}>
            <Text style={styles.payLabel}>Método de Pagamento</Text>
            <Text style={styles.payValue}>{formatPaymentMethod(booking.paymentMethod)}</Text>
          </View>
          <View style={styles.payRow}>
            <Text style={styles.payLabel}>Valor Total</Text>
            <Text style={styles.payTotal}>{formatBRL(pricing.total)}</Text>
          </View>
        </View>

        <Pressable
          onPress={close}
          style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.85 }]}
        >
          <Text style={styles.backBtnText}>Voltar ao Início</Text>
        </Pressable>

        <Pressable
          onPress={shareReceipt}
          style={({ pressed }) => [styles.shareBtn, pressed && { opacity: 0.85 }]}
        >
          <Icon name="share" size={20} color={theme.colors.onSurfaceVariant} />
          <Text style={styles.shareBtnText}>Compartilhar Comprovante</Text>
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
    paddingBottom: 80,
    alignItems: "center",
    gap: 14
  },
  check: {
    width: 86,
    height: 86,
    borderRadius: theme.radius.full,
    backgroundColor: "rgba(37, 99, 235, 0.12)",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10
  },
  h1: {
    fontSize: 42,
    fontWeight: "900",
    color: theme.colors.onSurface,
    textAlign: "center",
    letterSpacing: -1
  },
  sub: {
    fontSize: 16,
    color: theme.colors.onSurfaceVariant,
    textAlign: "center"
  },
  card: {
    width: "100%",
    backgroundColor: theme.colors.surface,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: theme.colors.surfaceVariant,
    padding: 16,
    gap: 12
  },
  cardRowTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10
  },
  miniLabel: {
    fontSize: 12,
    fontWeight: "900",
    letterSpacing: 1.4,
    color: theme.colors.onSurfaceVariant
  },
  miniValue: {
    fontSize: 16,
    fontWeight: "900",
    color: theme.colors.onSurface
  },
  detail: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: theme.colors.surfaceLow,
    borderWidth: 1,
    borderColor: theme.colors.surfaceVariant,
    borderRadius: 16,
    padding: 12
  },
  detailIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.surfaceVariant,
    alignItems: "center",
    justifyContent: "center"
  },
  detailLabel: {
    color: theme.colors.outline,
    fontWeight: "800"
  },
  detailValue: {
    color: theme.colors.onSurface,
    fontWeight: "900",
    fontSize: 18,
    marginTop: 2
  },
  sep: {
    height: 1,
    backgroundColor: theme.colors.surfaceVariant,
    marginTop: 4
  },
  payRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  payLabel: {
    color: theme.colors.onSurfaceVariant,
    fontWeight: "800"
  },
  payValue: {
    color: theme.colors.onSurface,
    fontWeight: "900"
  },
  payTotal: {
    color: theme.colors.onSurface,
    fontWeight: "900",
    fontSize: 26
  },
  backBtn: {
    width: "100%",
    backgroundColor: theme.colors.primary,
    borderRadius: 18,
    paddingVertical: 16,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10
  },
  backBtnText: {
    color: "#fff",
    fontWeight: "900",
    fontSize: 18
  },
  shareBtn: {
    width: "100%",
    backgroundColor: theme.colors.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: theme.colors.surfaceVariant,
    paddingVertical: 16,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 10
  },
  shareBtnText: {
    color: theme.colors.onSurfaceVariant,
    fontWeight: "900",
    fontSize: 16
  }
});
