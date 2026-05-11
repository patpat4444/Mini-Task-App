import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function taskDetail() {
  const { id, title, description, status } = useLocalSearchParams<{
      id: string;
      title: string;
      description: string;
      status: string;
    }>();


  return (
    <View style={styles.container}>
      <Text style={styles.title}>Task Detail</Text>
      <Text style={styles.label}>ID:{id} </Text>
      <Text style={styles.label}>Title: {title} </Text>
      <Text style={styles.label}>Description: {description} </Text>
      <Text style={styles.label}>Status: {status} </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    paddingTop: 64,
    backgroundColor: "#0F0E17",
  },
  title: {
    fontSize: 30,
    fontWeight: "700",
    marginBottom: 28,
    color: "#FFFFFE",
    letterSpacing: -0.5,
  },
  label: {
    fontSize: 15,
    marginBottom: 16,
    color: "#A8A4C8",
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: "#1A1928",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#2E2C45",
    lineHeight: 20,
  },
});