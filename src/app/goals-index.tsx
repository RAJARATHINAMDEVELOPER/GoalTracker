import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Haptics from "expo-haptics";
import { useEffect, useState } from "react";
import {
  Button,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
const STORAGE_KEY = "goals";

export default function GoalsIndex() {
  const [goals, setGoals] = useState<string[]>([]);
  const [goalInput, setGoalInput] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);

  const handleAddGoal = () => {
    setGoals((prevGoals: string[]) => [goalInput, ...prevGoals]);
    setGoalInput("");
  };

  useEffect(() => {
    const loadGoals = async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved) setGoals(JSON.parse(saved));
      } catch (e) {
        console.log("Failed to load goals", e);
      } finally {
        setIsLoaded(true);
      }
    };
    void loadGoals();
  }, []);
  useEffect(() => {
    if (!isLoaded) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(goals)).catch((e) =>
      console.log("Failed to save goals", e),
    );
  }, [goals, isLoaded]);
  return (
    <>
      <View style={styles.goalContainer}>
        <Text style={styles.goalText}>Goals</Text>
      </View>
      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Enter a goal..."
          style={styles.inputText}
          value={goalInput}
          onChangeText={setGoalInput}
        />
        <Button title="Add Goal" onPress={handleAddGoal} />
      </View>
      <View style={styles.goalListContainer}>
        <FlatList
          data={goals}
          keyExtractor={(_, index) => index.toString()}
          renderItem={({ item }) => (
            <Pressable
              style={({ pressed }) => [
                styles.goalListText,
                pressed && styles.goalPressed,
              ]}
              onLongPress={() => {
                void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                setGoals((prevGoals) =>
                  prevGoals.filter((goal) => goal !== item),
                );
              }}
            >
              <Text style={styles.goalText}>{item}</Text>
            </Pressable>
          )}
        />
      </View>
    </>
  );
}
const styles = StyleSheet.create({
  goalContainer: {
    padding: 10,
    marginVertical: 50,
    backgroundColor: "#6d0e77",
    borderRadius: 5,
    marginHorizontal: 20,
  },
  goalText: {
    fontSize: 18,
    color: "#fff",
  },
  inputContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: 20,
    width: "90%",
  },
  inputText: {
    borderBottomColor: "#ccc",
    borderBottomWidth: 1,
    padding: 10,
    width: "80%",
    flex: 1,
    marginRight: 10,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 5,
  },
  goalListContainer: {
    marginTop: 20,
    marginHorizontal: 20,
  },
  goalListText: {
    padding: 10,
    backgroundColor: "#61095f",
    borderRadius: 5,
    marginBottom: 10,
  },
  goalPressed: {
    opacity: 0.6,
    transform: [{ scale: 0.97 }],
  },
});
