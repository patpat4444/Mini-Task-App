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
              <Text style = {styles.taskStatus}> {item.status} </Text>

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
  },
  title: {
    fontSize: 30,
    fontWeight: "600",
    marginBottom: 16,
  },
  addButton: {
    backgroundColor: "#2D6A4F",
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    alignSelf: "flex-start",
  },
  addButtonText: {
    color: "#fff",
    fontWeight: "500",
  },
  taskTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 10,
    marginBottom: 6,
  },
  taskDescription: {
    fontSize: 14,
    color: "#555",
    marginBottom: 16,
  },
  taskStatus: {
    fontSize: 12,
    fontWeight: "600",
    marginBottom: 12,
  },
  actions: {
    flexDirection: "row",
    gap: 12,
  },
  emptyText: {
    fontSize: 16,
    color: "#555",
    marginTop: 20,
  },
  detailButton: {
    backgroundColor: "#1A1A1A",
    padding: 20,
    borderRadius: 8,
  },
  detailButtonText: {
    color: "#fff",
    fontWeight: "600",
  },
  deleteButton: {
    backgroundColor: "#D00000",
    padding: 20,
    borderRadius: 8,
  },
  deleteButtonText: {
    color: "#fff",
    fontWeight: "600",
  },
})