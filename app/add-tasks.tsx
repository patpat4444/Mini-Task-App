import { addTask } from "@/lib/database";
import { router } from "expo-router";
import React, { useState } from "react";
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from "react-native";


const statusOptions = ["Pending", "Ongoing", "Finished"];
export default function AddTaskScreen() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("");

  // Function to get status-specific styling
  const getStatusButtonStyle = (option: string) => {
    if (status !== option) return {};
    switch (option) {
      case "Pending":
        return styles.statusPendingActive;
      case "Ongoing":
        return styles.statusOngoingActive;
      case "Finished":
        return styles.statusFinishedActive;
      default:
        return {};
    }
  };


  const handleSave = async () => {
    try {
        if (!title.trim()) {
            throw new Error("Task title is required");
        }
        // call the addTask Function from database file
        addTask(title, description, status);

        Alert.alert("Saved!", `Task "${title}" added successfully.`);
        router.back();
    } catch (error) {
      Alert.alert("Error", error instanceof Error ? error.message : "Something Went Wrong");
    }
  }



  return (
    <View style={styles.containe}>
      <Text style = {styles.title}>Add Task</Text>

    <TextInput
    style = {[styles.input,]}
    placeholder = "Enter Task Title: "
    value = {title}
    onChangeText = {setTitle}
    />

    <TextInput
    style = {[styles.input, styles.textArea]}
    placeholder = "Enter Task Description: "
    value = {description}
    onChangeText = {setDescription}
    />

    <Text style = {styles.label}>Select Status:</Text>
    <View style = {styles.statusContainer}>
      {statusOptions.map((option) => (
        <Pressable
        key = {option}
        style = {[styles.statusButton,
        status === option && styles.statusButtonActive,
        getStatusButtonStyle(option)
        ]}
        onPress={() => setStatus(option)}
        >
          <Text
          style = {[styles.statusButtonText,
          status === option && styles.statusButtonTextActive,
          ]}
          >{option}</Text>

        </Pressable>

      ))}

    </View>
    <Pressable style = {styles.button} onPress={handleSave}>
        <Text style = {styles.buttontext}>Save Task</Text>
    </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  containe: {
    flex: 1,
    padding: 24,
    paddingTop: 64,
    backgroundColor: "#0F0E17",
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    marginBottom: 28,
    color: "#FFFFFE",
    letterSpacing: -0.5,
  },
  input: {
    borderWidth: 1.5,
    borderColor: "#2E2C45",
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
    color: "#000000",
    backgroundColor: "#6d6dcb",
    fontSize: 15,
  },
  textArea: {
    height: 100,
    textAlignVertical: "top",
  },
  button: {
    backgroundColor: "#5638cf",
    padding: 16,
    borderRadius: 14,
    shadowColor: "#6C63FF",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.45,
    shadowRadius: 14,
    elevation: 10,
  },
  buttontext: {
    color: "#f7eaea",
    fontWeight: "700",
    textAlign: "center",
    fontSize: 16,
    letterSpacing: 0.4,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 14,
    color: "#A8A4C8",
    letterSpacing: 0.3,
  },
  statusButton: {
    borderWidth: 1.5,
    borderColor: "#2E2C45",
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 22,
    backgroundColor: "#1A1928",
  },
  statusButtonActive: {
    borderColor: "#6C63FF",
  },
  statusPendingActive: {
    backgroundColor: "#FFA500",
  },
  statusOngoingActive: {
    backgroundColor: "#3498DB",
  },
  statusFinishedActive: {
    backgroundColor: "#27AE60",
  },
  statusContainer: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 28,
    flexWrap: "wrap",
  },
  statusButtonText: {
    color: "#A8A4C8",
    fontWeight: "500",
  },
  statusButtonTextActive: {
    color: "#fff",
    fontWeight: "700",
  },
});