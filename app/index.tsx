import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  TouchableOpacity,
  StyleSheet
} from "react-native";

import { db } from "../firebaseConfig";

import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc
} from "firebase/firestore";

type Todo = {
  id: string;
  text: string;
  completed: boolean;
};

export default function App() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState<Todo[]>([]);

  const todoRef = collection(db, "todos");

  // READ
  const fetchTodos = async () => {
    const data = await getDocs(todoRef);
    setTodos(
      data.docs.map((doc) => ({
        ...(doc.data() as Omit<Todo, "id">),
        id: doc.id
      }))
    );
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // CREATE
  const addTodo = async () => {
    if (text.trim() === "") return;
    await addDoc(todoRef, {
      text: text,
      completed: false
    });
    setText("");
    fetchTodos();
  };

  // DELETE
  const deleteTodo = async (id: string) => {
    await deleteDoc(doc(db, "todos", id));
    fetchTodos();
  };

  // UPDATE
  const toggleComplete = async (item: Todo) => {
    await updateDoc(doc(db, "todos", item.id), {
      completed: !item.completed
    });
    fetchTodos();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Todo App</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter task..."
        value={text}
        onChangeText={setText}
      />

      <Button title="Add Todo" onPress={addTodo} />

      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.todoItem}>
            <TouchableOpacity onPress={() => toggleComplete(item)}>
              <Text
                style={[
                  styles.todoText,
                  item.completed && { textDecorationLine: "line-through" }
                ]}
              >
                {item.text}
              </Text>
            </TouchableOpacity>
            <Button title="Delete" onPress={() => deleteTodo(item.id)} />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 50,
    backgroundColor: "#ffffff"
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#000000"
  },
  input: {
    borderWidth: 1,
    borderColor: "#cccccc",
    padding: 10,
    marginBottom: 10,
    color: "#000000",
    backgroundColor: "#ffffff"
  },
  todoItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 10
  },
  todoText: {
    fontSize: 18,
    color: "#000000"
  }
});