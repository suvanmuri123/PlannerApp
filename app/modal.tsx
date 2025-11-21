import { useState } from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
// FIXED IMPORT: Use only one set of dots because this file is in 'app/'
import { useUser } from "../context/UserContext";

export default function MoodScreen() {
  const { addMood } = useUser(); // Get the function to save mood
  const [selected, setSelected] = useState(null);

  const moods = [
    { label: "Happy", emoji: "😁", color: "#4CD964" },
    { label: "Neutral", emoji: "😐", color: "#FFCC00" },
    { label: "Sad", emoji: "😔", color: "#5AC8FA" },
    { label: "Tired", emoji: "😴", color: "#8E8E93" },
    { label: "Stressed", emoji: "🤯", color: "#FF3B30" },
  ];

  const handleSelectMood = (mood) => {
    setSelected(mood.label);
    addMood(mood.label); // Save to context
    Alert.alert("Mood Saved", `You are feeling ${mood.label} today.`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>How are you today?</Text>
      
      <View style={styles.grid}>
        {moods.map((mood) => (
          <TouchableOpacity 
            key={mood.label} 
            style={[styles.card, { backgroundColor: mood.color }]}
            onPress={() => handleSelectMood(mood)}
          >
            <Text style={styles.emoji}>{mood.emoji}</Text>
            <Text style={styles.label}>{mood.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {selected && (
        <Text style={styles.summary}>
          Logged: {selected}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 60, backgroundColor: '#fff', alignItems: 'center' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 40 },
  
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 15 },
  
  card: {
    width: 140, height: 140, borderRadius: 20,
    justifyContent: 'center', alignItems: 'center',
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2, shadowRadius: 4, elevation: 5,
  },
  emoji: { fontSize: 50, marginBottom: 10 },
  label: { fontSize: 18, fontWeight: 'bold', color: 'white' },
  
  summary: { marginTop: 40, fontSize: 18, color: '#555', fontStyle: 'italic' }
});