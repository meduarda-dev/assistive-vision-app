import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useAuth } from "@/contexts/auth";
import { colors } from "@/styles/theme";

export default function LoginScreen() {
  const { signIn } = useAuth();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>VisionApp</Text>
      <Text style={styles.subtitle}>Assistência visual inteligente</Text>
      <TouchableOpacity style={styles.button} onPress={() => signIn("token")}>
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: colors.background },
  title: { fontSize: 32, fontWeight: "700", color: colors.white, marginBottom: 8 },
  subtitle: { fontSize: 16, color: colors.gray, marginBottom: 40 },
  button: { backgroundColor: colors.accent, paddingHorizontal: 40, paddingVertical: 14, borderRadius: 8 },
  buttonText: { color: colors.white, fontSize: 16, fontWeight: "600" },
});
