import { createContext, useContext, useState } from 'react';

// 1. Create the Context (The "Brain")
const UserContext = createContext();

// 2. Create the Provider (The "Wrapper" that gives access)
export const UserProvider = ({ children }) => {
  const [taskList, setTaskList] = useState([]);
  const [moodHistory, setMoodHistory] = useState([]); // We store a list of moods now

  // Helper to add a task
  const addTask = (text) => {
    setTaskList([...taskList, { id: Date.now().toString(), text, done: false }]);
  };

  // Helper to toggle done/not done
  const toggleTask = (id) => {
    setTaskList(taskList.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  // Helper to add a mood entry
  const addMood = (moodLabel) => {
    const today = new Date().toLocaleDateString();
    // Remove any existing mood for "today" and add the new one
    const cleanedHistory = moodHistory.filter(m => m.date !== today);
    setMoodHistory([...cleanedHistory, { date: today, mood: moodLabel }]);
  };

  return (
    <UserContext.Provider value={{ taskList, addTask, toggleTask, moodHistory, addMood }}>
      {children}
    </UserContext.Provider>
  );
};

// 3. A simple hook to use the brain easily
export const useUser = () => useContext(UserContext);