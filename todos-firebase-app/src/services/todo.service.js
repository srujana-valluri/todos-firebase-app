import { db } from "../firebase";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";

const todosRef = collection(db, "todos");

export const addTodo = (todo) => addDoc(todosRef, todo);

export const getTodos = () => getDocs(todosRef);

export const deleteTodo = (id) => deleteDoc(doc(db, "todos", id));

export const updateTodo = (id, data) =>
  updateDoc(doc(db, "todos", id), data);
