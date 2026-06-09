import Constants from "expo-constants";

export const ENV = {
  API_BASE_URL: Constants.expoConfig?.extra?.API_BASE_URL ?? "http://localhost:3000",
};
