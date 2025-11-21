import { useState } from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
// 1. Import the Brain (Double dots to go up 2 folders)
import { useUser } from "../../context/UserContext";

export default function MoodScreen() {
  const [mood, setMood] = useState(null);
  
  // 2. Get the "addMood" function from the context
  const { addMood } = useUser();

  // 3. These labels match the Graph screen exactly so stats work
  const moodOptions = [
    { label: "Happy", emoji: "😁" },
    { label: "Neutral", emoji: "😐" },
    { label: "Sad", emoji: "😔" },
    { label: "Tired", emoji: "😴" },
    { label: "Stressed", emoji: "🤯" },
  ];

  const handleSelectMood = (label) => {
    setMood(label);      // Update local screen
    addMood(label);      // Save to global "Brain" for the Graph
    Alert.alert("Saved!", `Mood logged: ${label}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Daily Reflection 💭</Text>
      <Text style={styles.subText}>How are you feeling today?</Text>
      
      <View style={styles.moodContainer}>
        {moodOptions.map((option) => (
          <TouchableOpacity 
            key={option.label} 
            onPress={() => handleSelectMood(option.label)}
            style={[
              styles.moodButton, 
              mood === option.label && styles.selectedMood
            ]}
          >
            <Text style={styles.moodEmoji}>{option.emoji}</Text>
            <Text style={styles.moodText}>{option.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {mood && <Text style={styles.moodSummary}>Current Mood: {mood}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center', backgroundColor: '#fff' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 10, textAlign: 'center' },
  subText: { color: '#666', marginBottom: 30, textAlign: 'center', fontSize: 16 },
  
  // Updated to wrap items if there are many
  moodContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 10 },
  
  moodButton: { alignItems: 'center', padding: 10, borderRadius: 15, borderWidth: 1, borderColor: '#ddd', width: '28%', marginBottom: 10 },
  selectedMood: { backgroundColor: '#e0f7fa', borderColor: '#00acc1', borderWidth: 2 },
  
  moodEmoji: { fontSize: 30 },
  moodText: { fontSize: 12, marginTop: 5, fontWeight: '600' },
  moodSummary: { marginTop: 30, fontStyle: 'italic', color: '#00acc1', fontWeight: 'bold', textAlign: 'center', fontSize: 18 },
});