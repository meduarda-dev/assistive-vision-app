import { ExpoConfig, ConfigContext } from 'expo/config';
import fs from 'fs';
const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: "VisionApp",
  slug: "vision-app",
  version: pkg.version,
  orientation: "portrait",
  icon: "./assets/images/icon.png",
  userInterfaceStyle: "light",
  extra: {
    API_BASE_URL: process.env.EXPO_PUBLIC_API_BASE_URL!,
  },
  newArchEnabled: true,
  splash: {
    image: "./assets/images/splash.png",
    resizeMode: "contain",
    backgroundColor: "#1A1A2E",
  },
  ios: {
    bundleIdentifier: "com.visionapp.mobile",
    supportsTablet: true,
  },
  android: {
    adaptiveIcon: {
      foregroundImage: "./assets/images/icon.png",
      backgroundColor: "#1A1A2E",
    },
    package: "com.visionapp.mobile",
    permissions: ["CAMERA"],
  },
  plugins: [
    "expo-font",
    "expo-secure-store",
    [
      "expo-camera",
      { cameraPermission: "Permitir acesso à câmera para análise visual." }
    ],
  ],
});
