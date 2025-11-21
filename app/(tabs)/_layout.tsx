import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
// It MUST look like this (../../):
import { UserProvider } from "../../context/UserContext";
export default function Layout() {
  return (
    <UserProvider>
      <Tabs screenOptions={{ tabBarActiveTintColor: '#007AFF', headerShown: false }}>
        
        <Tabs.Screen 
          name="index" 
          options={{ 
            title: "Tasks", 
            tabBarIcon: ({ color }) => <Ionicons name="list" size={24} color={color} /> 
          }} 
        />
        
        <Tabs.Screen 
          name="timer" 
          options={{ 
            title: "Timer", 
            tabBarIcon: ({ color }) => <Ionicons name="timer-outline" size={24} color={color} /> 
          }} 
        />

        <Tabs.Screen 
          name="mood" 
          options={{ 
            title: "Mood", 
            tabBarIcon: ({ color }) => <Ionicons name="happy-outline" size={24} color={color} /> 
          }} 
        />

        <Tabs.Screen 
          name="graph" 
          options={{ 
            title: "Stats", 
            tabBarIcon: ({ color }) => <Ionicons name="bar-chart-outline" size={24} color={color} /> 
          }} 
        />

      </Tabs>
    </UserProvider>
  );
}