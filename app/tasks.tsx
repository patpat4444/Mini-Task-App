import { deleteTask, getTasks } from '@/lib/database';
import { router, useFocusEffect } from "expo-router";
import React, { useCallback, useState } from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from "react-native";

export default function TaskScreen() {
type Task = {
  id: number;
  title: string;
  description: string;
  status: string;
};
const [tasks, setTasks] = useState<Task[]>([]);

//This is to fetch Tasks from database getTask Function
const loadTask = async () => {
  try{
    //Fetch the data from Database and pass data to variable
    const data = await getTasks();
    setTasks(data);
  } catch (error) {
    Alert.alert("Load Error", "Failed to load the task");
  }
};

useFocusEffect(
  useCallback(() => {
    loadTask();
  }, [])
);

//This is for delete function and refresh
const handleDelete = (id: number) => {
  try{
    deleteTask(id);
    loadTask();
  } catch (error) {
    Alert.alert("Delete Error", "Failed to Delete the Task");
  }
}

return (
  <View style = {styles.container}>
    <Text style = {styles.title}>Tasks List</Text>
    <Pressable style = {styles.addButton} onPress={() => router.push("/add-tasks")}>
    <Text style = {styles.addButtonText}>Add Task</Text>
    </Pressable>


  {tasks.length === 0 ? (
        <Text style = {styles.emptyText}> No Task Yet </Text>
  ): (
        <FlatList
        data = {tasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({item}) => (
          <View style = {styles.card}>
              <Text style = {styles.taskTitle}> {item.title} </Text>
              <Text style = {styles.taskDescription}> {item.description} </Text>
              <View style = {[
                styles.statusBadge,
                item.status === 'Pending' && styles.statusPending,
                item.status === 'Ongoing' && styles.statusOngoing,
                item.status === 'Finished' && styles.statusFinished,
              ]}>
                <Text style = {styles.statusBadgeText}> {item.status} </Text>
              </View>

          <View style = {styles.actions}>
              <Pressable
              style = {styles.detailButton}
                onPress={() =>
                  router.push({
                  pathname: "/task-detail",
                  params: { id: item.id, title: item.title, description: item.description, status: item.status },
              })}>
              <Text style = {styles.detailButtonText}>View Task Details</Text>
              </Pressable>
              <Pressable style = {styles.deleteButton} onPress={() => handleDelete(item.id)}>
              <Text style = {styles.deleteButtonText}>Delete</Text>
              </Pressable>
          </View>
          </View>

        )}/>
  ) }

  </View>
)
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
    backgroundColor: "#0F0E17",
  },
  title: {
    fontSize: 30,
    fontWeight: "700",
    marginBottom: 16,
    color: "#FFFFFE",
    letterSpacing: -0.5,
  },
  addButton: {
    backgroundColor: "#6C63FF",
    padding: 12,
    borderRadius: 12,
    marginBottom: 20,
    alignSelf: "flex-start",
    paddingHorizontal: 20,
    shadowColor: "#6C63FF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 6,
  },
  addButtonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 14,
    letterSpacing: 0.3,
  },
  taskTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 6,
    color: "#FFFFFE",
  },
  card: {
    backgroundColor: "#1A1928",
    padding: 18,
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#2E2C45",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  taskDescription: {
    fontSize: 14,
    color: "#A8A4C8",
    marginBottom: 10,
    lineHeight: 20,
  },
  statusBadge: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginBottom: 14,
    alignSelf: "flex-start",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  statusPending: {
    backgroundColor: "#FFA500",
  },
  statusOngoing: {
    backgroundColor: "#3498DB",
  },
  statusFinished: {
    backgroundColor: "#27AE60",
  },
  statusBadgeText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#FFFFFF",
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },
  actions: {
    flexDirection: "row",
    gap: 10,
  },
  emptyText: {
    fontSize: 16,
    color: "#6B6880",
    marginTop: 40,
    textAlign: "center",
  },
  detailButton: {
    backgroundColor: "#6C63FF",
    padding: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    flex: 1,
    alignItems: "center",
  },
  detailButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 13,
  },
  deleteButton: {
    backgroundColor: "#2A1A1A",
    padding: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#5C1E1E",
  },
  deleteButtonText: {
    color: "#FF6B6B",
    fontWeight: "600",
    fontSize: 13,
  },
});