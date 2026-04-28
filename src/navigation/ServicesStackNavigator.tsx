import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { ConfigureServiceScreen } from "../screens/services/ConfigureServiceScreen";
import { PaymentScreen } from "../screens/services/PaymentScreen";
import { ReceiptScreen } from "../screens/services/ReceiptScreen";
import { WorkshopFormScreen } from "../screens/services/WorkshopFormScreen";
import { WorkshopsMapScreen } from "../screens/services/WorkshopsMapScreen";
import { WorkshopsScreen } from "../screens/services/WorkshopsScreen";
import { SelectVehicleScreen } from "../screens/vehicles/SelectVehicleScreen";
import { VehicleFormScreen } from "../screens/vehicles/VehicleFormScreen";
import { useBooking } from "../state/booking";
import { theme } from "../theme/theme";
import type { ServicesStackParamList } from "./types";

const Stack = createNativeStackNavigator<ServicesStackParamList>();

function WorkshopsRoute({
  navigation
}: NativeStackScreenProps<ServicesStackParamList, "Workshops">) {
  return (
    <WorkshopsScreen
      onSelectWorkshop={() => navigation.navigate("ConfigureService")}
      onAddWorkshop={() => navigation.navigate("WorkshopForm")}
      onOpenMap={() => navigation.navigate("WorkshopsMap")}
      onEditWorkshop={(workshopId) => navigation.navigate("WorkshopForm", { workshopId })}
    />
  );
}

function WorkshopsMapRoute({
  navigation
}: NativeStackScreenProps<ServicesStackParamList, "WorkshopsMap">) {
  return (
    <WorkshopsMapScreen
      onBack={() => navigation.goBack()}
      onAddWorkshop={() => navigation.navigate("WorkshopForm")}
      onSelectWorkshop={() => navigation.navigate("ConfigureService")}
    />
  );
}

function WorkshopFormRoute({
  navigation,
  route
}: NativeStackScreenProps<ServicesStackParamList, "WorkshopForm">) {
  return (
    <WorkshopFormScreen
      workshopId={route.params?.workshopId}
      onBack={() => navigation.goBack()}
      onSaved={() => navigation.goBack()}
    />
  );
}

function ConfigureServiceRoute({
  navigation
}: NativeStackScreenProps<ServicesStackParamList, "ConfigureService">) {
  return (
    <ConfigureServiceScreen
      onBack={() => navigation.goBack()}
      onChangeVehicle={() => navigation.navigate("SelectVehicle")}
      onNewVehicle={() => navigation.navigate("VehicleForm")}
      onProceed={() => navigation.navigate("Payment")}
    />
  );
}

function SelectVehicleRoute({
  navigation
}: NativeStackScreenProps<ServicesStackParamList, "SelectVehicle">) {
  return (
    <SelectVehicleScreen
      onBack={() => navigation.goBack()}
      onAddVehicle={() => navigation.navigate("VehicleForm")}
    />
  );
}

function VehicleFormRoute({
  navigation,
  route
}: NativeStackScreenProps<ServicesStackParamList, "VehicleForm">) {
  const { setVehicleId } = useBooking();

  return (
    <VehicleFormScreen
      vehicleId={route.params?.vehicleId}
      onBack={() => navigation.goBack()}
      onSaved={(vehicleId) => {
        setVehicleId(vehicleId);
        navigation.goBack();
      }}
    />
  );
}

function PaymentRoute({
  navigation
}: NativeStackScreenProps<ServicesStackParamList, "Payment">) {
  return (
    <PaymentScreen
      onBack={() => navigation.goBack()}
      onConfirm={() => navigation.navigate("Receipt")}
    />
  );
}

function ReceiptRoute({
  navigation
}: NativeStackScreenProps<ServicesStackParamList, "Receipt">) {
  return (
    <ReceiptScreen
      onClose={() => {
        navigation.popToTop();
        navigation.getParent()?.navigate("Explore" as never);
      }}
    />
  );
}

export function ServicesStackNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Workshops"
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: theme.colors.background }
      }}
    >
      <Stack.Screen name="Workshops" component={WorkshopsRoute} />
      <Stack.Screen name="WorkshopsMap" component={WorkshopsMapRoute} />
      <Stack.Screen name="WorkshopForm" component={WorkshopFormRoute} />
      <Stack.Screen name="SelectVehicle" component={SelectVehicleRoute} />
      <Stack.Screen name="VehicleForm" component={VehicleFormRoute} />
      <Stack.Screen name="ConfigureService" component={ConfigureServiceRoute} />
      <Stack.Screen name="Payment" component={PaymentRoute} />
      <Stack.Screen name="Receipt" component={ReceiptRoute} />
    </Stack.Navigator>
  );
}
