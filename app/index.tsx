import { initDatabase } from "@/lib/database";
import { router } from "expo-router";
import { useEffect } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";


export default function Index() {

//useEffect

useEffect(() => {
  try {
    initDatabase();
  } catch (error) {
    console.error("Database Error", "Failed to initialized Database");
  }
}, [])



  return (
    <View style={styles.container}>
      <Text style = {styles.title}>Mini Task Application</Text>
      <Pressable style = {styles.button} onPress={() => router.push("/tasks")}>
      <Text style = {styles.buttonText}>Open Task</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    backgroundColor: "#0F0E17",
  },
  title: {
    fontSize: 35,
    fontWeight: "700",
    marginBottom: 32,
    textAlign: "center",
    color: "#FFFFFE",
    letterSpacing: -0.5,
    lineHeight: 42,
  },
  button: {
    backgroundColor: "#6C63FF",
    paddingHorizontal: 36,
    paddingVertical: 16,
    borderRadius: 16,
    shadowColor: "#6C63FF",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.45,
    shadowRadius: 14,
    elevation: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
});