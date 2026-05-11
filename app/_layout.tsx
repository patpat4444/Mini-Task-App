import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { StyleSheet } from "react-native";

export default function RootLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#007AFF",
        tabBarInactiveTintColor: "#8E8E93",
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabBarLabel,
      }}>
      <Tabs.Screen
        name="index"
        options = {{
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
        />

          <Tabs.Screen
        name="tasks"
        options = {{
          title: "Tasks",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="list" size={size} color={color} />
          ),
        }}
        />
        
          <Tabs.Screen
        name="add-tasks"
        options = {{
          title: "Add Tasks",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="add-circle" size={size} color={color} />
          ),
        }}
        />

          <Tabs.Screen
        name="task-detail"
        options = {{
          href: null,
        }}
        />
        
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    height: 70,
    paddingBottom: 10,
    paddingTop: 8,
    backgroundColor: "#F9F9F9",
    borderTopWidth: 1,
    borderTopColor: "#E5E5EA",

    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2
  },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 8,
  },
  tabBarLabel: {
    fontSize: 12,
    fontWeight: "500",
  },

});