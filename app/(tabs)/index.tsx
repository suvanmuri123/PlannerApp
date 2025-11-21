import { useState } from "react";
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
// FIXED IMPORT BELOW: (Notice the ../..)
// DELETE the old import and PASTE this:
import { useUser } from "../../context/UserContext";

export default function TaskScreen() {
  const [task, setTask] = useState(""); 
  const { taskList, addTask, toggleTask } = useUser();

  const handleAddTask = () => {
    if (task.length > 0) {
      addTask(task); 
      setTask(""); 
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Tasks 📝</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Enter a task..."
          value={task}
          onChangeText={(text) => setTask(text)}
        />
        <TouchableOpacity onPress={handleAddTask} style={styles.addButton}>
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={taskList}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => toggleTask(item.id)}>
            <View style={[styles.taskItem, item.done && styles.taskItemDone]}>
              <Text style={[styles.taskText, item.done && styles.taskTextDone]}>
                {item.done ? "✅ " : "⬜ "}{item.text}
              </Text>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={<Text style={styles.emptyText}>No tasks yet. Time to plan! 🚀</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 50, backgroundColor: '#fff' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  inputContainer: { flexDirection: 'row', marginBottom: 20 },
  input: { flex: 1, borderWidth: 1, borderColor: '#ccc', padding: 12, borderRadius: 8, marginRight: 10, fontSize: 16 },
  addButton: { backgroundColor: '#007AFF', padding: 12, borderRadius: 8, justifyContent: 'center', paddingHorizontal: 20 },
  addButtonText: { color: 'white', fontSize: 24, fontWeight: 'bold' },
  taskItem: { padding: 15, backgroundColor: '#f9f9f9', borderBottomWidth: 1, borderBottomColor: '#eee', marginBottom: 8, borderRadius: 8 },
  taskItemDone: { backgroundColor: '#e8f5e9' },
  taskText: { fontSize: 16 },
  taskTextDone: { textDecorationLine: 'line-through', color: '#888' },
  emptyText: { textAlign: 'center', color: '#999', marginTop: 50, fontStyle: 'italic' }
});