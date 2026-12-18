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

export default function GoalsIndex() {
  const [goals, setGoals] = useState<string[]>([]);
  const [goalInput, setGoalInput] = useState("");

  const handleAddGoal = () => {
    setGoals((prevGoals: string[]) => [goalInput, ...prevGoals]);
    setGoalInput("");
  };
  useEffect(() => {
    console.log("Goals updated:", goals);
  }, [goals]);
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
              onLongPress={() => {
                setGoals((prevGoals) =>
                  prevGoals.filter((goal) => goal !== item),
                );
              }}
            >
              <View style={styles.goalListText}>
                <Text style={styles.goalText}>{item}</Text>
              </View>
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
    padding: 5,
    width: "80%",
    flex: 1,
    marginRight: 10,
    borderColor: "#ccc",
    borderWidth: 1,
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
});
