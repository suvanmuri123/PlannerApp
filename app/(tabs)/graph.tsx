import { ScrollView, StyleSheet, Text, View } from "react-native";
// DELETE the old import and PASTE this:
import { useUser } from "../../context/UserContext";

export default function GraphScreen() {
  const { moodHistory } = useUser();

  const moodCategories = [
    { label: "Happy", color: "#4CD964" },
    { label: "Neutral", color: "#FFCC00" },
    { label: "Sad", color: "#5AC8FA" },
    { label: "Tired", color: "#8E8E93" },
    { label: "Stressed", color: "#FF3B30" },
  ];

  const getTotal = (label) => moodHistory.filter((m) => m.mood === label).length;
  const totalEntries = moodHistory.length;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mood Statistics 📊</Text>
      
      {totalEntries === 0 ? (
        <Text style={styles.emptyText}>
          No mood data yet. Go to the Mood tab and log how you feel!
        </Text>
      ) : (
        <ScrollView style={{ width: '100%' }}>
          {moodCategories.map((category) => {
            const count = getTotal(category.label);
            const percentage = totalEntries > 0 ? (count / totalEntries) * 100 : 0;
            
            return (
              <View key={category.label} style={styles.row}>
                {/* Label */}
                <Text style={styles.label}>{category.label}</Text>
                
                {/* Bar */}
                <View style={styles.barContainer}>
                  <View 
                    style={[
                      styles.bar, 
                      { backgroundColor: category.color, width: `${percentage}%` }
                    ]} 
                  />
                </View>
                
                {/* Count */}
                <Text style={styles.count}>{count}</Text>
              </View>
            );
          })}
          
          <Text style={styles.totalText}>Total Entries: {totalEntries}</Text>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 20, 
    paddingTop: 60, 
    backgroundColor: '#fff', 
    alignItems: 'center' 
  },
  title: { 
    fontSize: 28, 
    fontWeight: 'bold', 
    marginBottom: 40 
  },
  row: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginBottom: 20, 
    width: '100%' 
  },
  label: { 
    width: 70, 
    fontSize: 16, 
    fontWeight: '600', 
    color: '#333' 
  },
  barContainer: { 
    flex: 1, 
    height: 20, 
    backgroundColor: '#eee', 
    borderRadius: 10, 
    overflow: 'hidden', 
    marginHorizontal: 10 
  },
  bar: { 
    height: '100%', 
    borderRadius: 10 
  },
  count: { 
    width: 30, 
    fontSize: 16, 
    fontWeight: 'bold', 
    textAlign: 'right', 
    color: '#555' 
  },
  emptyText: { 
    marginTop: 50, 
    fontSize: 16, 
    color: '#999', 
    textAlign: 'center', 
    paddingHorizontal: 20 
  },
  totalText: { 
    marginTop: 30, 
    fontSize: 18, 
    fontWeight: 'bold', 
    textAlign: 'center', 
    color: '#333' 
  }
});