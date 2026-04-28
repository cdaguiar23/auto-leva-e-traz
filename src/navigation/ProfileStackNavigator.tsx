import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { ProfileScreen } from "../screens/ProfileScreen";
import { EditProfileScreen } from "../screens/profile/EditProfileScreen";
import { VehicleDetailsScreen } from "../screens/profile/VehicleDetailsScreen";
import { VehicleReportScreen } from "../screens/profile/VehicleReportScreen";
import { VehicleFormScreen } from "../screens/vehicles/VehicleFormScreen";
import { theme } from "../theme/theme";
import type { ProfileStackParamList } from "./types";

const Stack = createNativeStackNavigator<ProfileStackParamList>();

function ProfileHomeRoute({
  navigation
}: NativeStackScreenProps<ProfileStackParamList, "ProfileHome">) {
  return (
    <ProfileScreen
      onAddVehicle={() => navigation.navigate("VehicleForm")}
      onEditProfile={() => navigation.navigate("EditProfile")}
      onVehicleSettings={(vehicleId) => navigation.navigate("VehicleDetails", { vehicleId })}
      onVehicleReport={(vehicleId) => navigation.navigate("VehicleReport", { vehicleId })}
    />
  );
}

function VehicleFormRoute({
  navigation,
  route
}: NativeStackScreenProps<ProfileStackParamList, "VehicleForm">) {
  return (
    <VehicleFormScreen
      vehicleId={route.params?.vehicleId}
      onBack={() => navigation.goBack()}
      onSaved={() => navigation.goBack()}
    />
  );
}

export function ProfileStackNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="ProfileHome"
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: theme.colors.background }
      }}
    >
      <Stack.Screen name="ProfileHome" component={ProfileHomeRoute} />
      <Stack.Screen name="EditProfile" component={EditProfileScreen} />
      <Stack.Screen name="VehicleForm" component={VehicleFormRoute} />
      <Stack.Screen name="VehicleDetails" component={VehicleDetailsScreen} />
      <Stack.Screen name="VehicleReport" component={VehicleReportScreen} />
    </Stack.Navigator>
  );
}

