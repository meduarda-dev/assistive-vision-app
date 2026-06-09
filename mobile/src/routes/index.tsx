import { useAuth } from "@/contexts/auth";
import AppRoutes from "./app.routes";
import AuthRoutes from "./auth.routes";

export default function RoutesApp() {
  const { signed } = useAuth();

  return signed ? <AppRoutes /> : <AuthRoutes />;
}
