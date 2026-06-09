import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "@/screens/app/home";
import CameraScreen from "@/screens/app/camera";

const Stack = createNativeStackNavigator();

export default function AppRoutes() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Camera" component={CameraScreen} />
    </Stack.Navigator>
  );
}
