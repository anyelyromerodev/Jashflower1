import { router } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, Image, StyleSheet, Text, View } from "react-native";

export default function Splash() {
  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/login");
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/images/logo.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.titulo}>JASHFLOWER</Text>

      <Text style={styles.subtitulo}>
        Flores eternas y detalles de limpiapipas 🌸
      </Text>

      <Text style={styles.bienvenido}>Bienvenido</Text>

      <ActivityIndicator size="large" color="#E899B4" style={styles.loader} />

      <Text style={styles.cargando}>Cargando aplicación...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF5F8",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 25,
  },
  logo: {
    width: 170,
    height: 170,
    marginBottom: 15,
  },
  titulo: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#B85C7E",
    letterSpacing: 1,
  },
  subtitulo: {
    fontSize: 16,
    color: "#7D6B73",
    textAlign: "center",
    marginTop: 8,
  },
  bienvenido: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#A688C4",
    marginTop: 14,
  },
  loader: {
    marginTop: 26,
  },
  cargando: {
    marginTop: 12,
    fontSize: 14,
    color: "#9E8B93",
  },
});
