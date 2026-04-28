import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { useAuth } from "../state/auth";
import { AuthStackNavigator } from "./AuthStackNavigator";
import { RootTabsNavigator } from "./RootTabsNavigator";

export function AppNavigator() {
  const { status } = useAuth();
  return (
    <NavigationContainer>
      {status === "signed_in" ? <RootTabsNavigator /> : <AuthStackNavigator />}
    </NavigationContainer>
  );
}
