import React from "react";
import { View, StyleSheet } from "react-native";
import GoogleAuthButton from "../components/GoogleAuthButton";

export default function LoginScreen() {
  return (
    <View style={styles.container}>
      <GoogleAuthButton />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
});
