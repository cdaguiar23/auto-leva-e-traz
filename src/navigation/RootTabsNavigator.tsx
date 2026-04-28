import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import type { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import { ExploreScreen } from "../screens/ExploreScreen";
import { TrackingScreen } from "../screens/TrackingScreen";
import { ProfileStackNavigator } from "./ProfileStackNavigator";
import { ServicesStackNavigator } from "./ServicesStackNavigator";
import { TabBar } from "./TabBar";
import type { RootTabParamList } from "./types";

const Tab = createBottomTabNavigator<RootTabParamList>();

function ExploreRoute({ navigation }: BottomTabScreenProps<RootTabParamList, "Explore">) {
  return (
    <ExploreScreen
      onGoServices={() => navigation.navigate("Services", { screen: "Workshops" })}
      onGoProfile={() => navigation.navigate("Profile")}
    />
  );
}

export function RootTabsNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <TabBar {...props} />}
    >
      <Tab.Screen name="Explore" component={ExploreRoute} />
      <Tab.Screen name="Services" component={ServicesStackNavigator} options={{ unmountOnBlur: true }} />
      <Tab.Screen name="Tracking" component={TrackingScreen} />
      <Tab.Screen name="Profile" component={ProfileStackNavigator} options={{ unmountOnBlur: true }} />
    </Tab.Navigator>
  );
}
