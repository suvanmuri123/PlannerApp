import { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function TimerScreen() {
  const [seconds, setSeconds] = useState(25 * 60); // 25 minutes in seconds
  const [isActive, setIsActive] = useState(false);

  // This makes the timer "tick" every second
  useEffect(() => {
    let interval = null;
    if (isActive && seconds > 0) {
      interval = setInterval(() => {
        setSeconds((seconds) => seconds - 1);
      }, 1000);
    } else if (seconds === 0) {
      setIsActive(false); // Stop when it hits 0
      alert("Time's up! Take a break. ☕");
    }
    return () => clearInterval(interval); // Cleanup when screen closes
  }, [isActive, seconds]);

  // Helper to make time look like "25:00" instead of "1500"
  const formatTime = (timeInSeconds) => {
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = timeInSeconds % 60;
    return `${minutes < 10 ? "0" : ""}${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  const toggleTimer = () => setIsActive(!isActive);
  const resetTimer = () => {
    setIsActive(false);
    setSeconds(25 * 60);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Focus Timer 🍅</Text>
      
      <View style={styles.timerCircle}>
        <Text style={styles.timeText}>{formatTime(seconds)}</Text>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity onPress={toggleTimer} style={[styles.button, isActive ? styles.stopButton : styles.startButton]}>
          <Text style={styles.buttonText}>{isActive ? "PAUSE" : "START"}</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={resetTimer} style={[styles.button, styles.resetButton]}>
          <Text style={[styles.buttonText, styles.resetText]}>RESET</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
  title: { fontSize: 32, fontWeight: 'bold', marginBottom: 40, color: '#333' },
  
  timerCircle: {
    width: 250, height: 250, borderRadius: 125, borderWidth: 8, borderColor: '#007AFF',
    justifyContent: 'center', alignItems: 'center', marginBottom: 50,
  },
  timeText: { fontSize: 60, fontWeight: 'bold', color: '#333' },
  
  buttonContainer: { flexDirection: 'row', gap: 20 },
  button: { paddingVertical: 15, paddingHorizontal: 30, borderRadius: 30 },
  startButton: { backgroundColor: '#007AFF' },
  stopButton: { backgroundColor: '#FF3B30' },
  resetButton: { backgroundColor: '#E5E5EA' },
  
  buttonText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
  resetText: { color: '#333' },
});