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

  container:{
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  title: {
    fontSize: 35,
    fontWeight: "700",
    marginBottom: 12,
    textAlign: "center",
  },
  button: {
    backgroundColor: "#2D6A4F",
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: "#fff",
  },
});
