import { db } from "./firebase";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  query,
  where,
} from "firebase/firestore";

const mealCollection = collection(db, "meals");

export const addMeal = async (meal, userId) => {
  await addDoc(mealCollection, { ...meal, userId });
};

export const getMeals = async (userId) => {
  const q = query(mealCollection, where("userId", "==", userId));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

export const deleteMeal = async (id) => {
  await deleteDoc(doc(db, "meals", id));
};
