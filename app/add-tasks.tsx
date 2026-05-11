import { addTask } from "@/lib/database";
import { router } from "expo-router";
import React, { useState } from "react";
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from "react-native";


const statusOptions = ["Pending", "Ongoing", "Finished"];
export default function AddTaskScreen() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("");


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
        ]}
        onPress={() => setStatus(option)}
        >
          <Text
          style = {[styles.statusButton,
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
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "600",
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  textArea: {
    height: 100,
    textAlignVertical: "top",
  },
  button: {
    backgroundColor: "#007AFF",
    padding: 14,
    borderRadius: 16,
  },
  buttontext: {
    color: "#fff",
    fontWeight: "500",
    textAlign: "center",
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 16,
  },
  statusButton: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 22,
    backgroundColor: "#f0f0f0",
  },
  statusButtonActive: {
    backgroundColor: "#007AFF",
    borderColor: "#007AFF",
  }, 
  statusContainer: {
    flexDirection: "row",
    gap: 36,
    marginBottom: 20,
    flexWrap: "wrap",
  },
  statusButtonText: {
    color: "#fff",
    fontWeight: "600",
  },
  statusButtonTextActive: {
    color: "#fff",
  },
})