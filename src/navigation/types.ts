import type { NavigatorScreenParams } from "@react-navigation/native";

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type ProfileStackParamList = {
  ProfileHome: undefined;
  EditProfile: undefined;
  VehicleForm: { vehicleId?: string } | undefined;
  VehicleDetails: { vehicleId: string };
  VehicleReport: { vehicleId: string };
};

export type ServicesStackParamList = {
  Workshops: undefined;
  WorkshopsMap: undefined;
  WorkshopForm: { workshopId?: string } | undefined;
  SelectVehicle: undefined;
  VehicleForm: { vehicleId?: string } | undefined;
  ConfigureService: undefined;
  Payment: undefined;
  Receipt: undefined;
};

export type RootTabParamList = {
  Explore: undefined;
  Services: NavigatorScreenParams<ServicesStackParamList> | undefined;
  Tracking: undefined;
  Profile: NavigatorScreenParams<ProfileStackParamList> | undefined;
};
