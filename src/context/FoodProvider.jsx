/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect } from "react";
import {
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  onSnapshot,
} from "firebase/firestore";
import { db } from "../firebase.js";
import { FoodContext } from "./FoodContext.jsx";

export function FoodProvider({ children }) {
  const [foods, setFoods] = useState([]);
  const [dailyLog, setDailyLog] = useState([]);
  const [totalCalories, setTotalCalories] = useState(0);

  const mealsCollection = collection(db, "meals");

  useEffect(() => {
    async function fetchStatic() {
      try {
        const foodsSnapshot = await getDocs(collection(db, "foods"));

        setFoods(foodsSnapshot.docs.map((doc) => doc.data()));
      } catch (error) {
        console.error("Error fetching foods/ingredients:", error);
      }
    }
    fetchStatic();

    const unsub = onSnapshot(mealsCollection, (snapshot) => {
      const mealsData = snapshot.docs.map((doc) => ({
        ...doc.data(),
        id: doc.id,
      }));
      setDailyLog(mealsData);
      setTotalCalories(mealsData.reduce((acc, m) => acc + m.calories, 0));
    });

    return () => unsub();
    
  }, []); 

 
  async function addMeal(meal, grams = 100) {
    const now = new Date().toISOString();
    let updatedMeal;

    setDailyLog((prev) => {
      const existing = prev.find((m) => m.name === meal.name);
      let newState;

      if (existing) {
        const addedCalories = (meal.calories / 100) * grams;
        const addedProtein = (meal.protein / 100) * grams;
        const addedFat = (meal.fat / 100) * grams;
        const addedCarbs = (meal.carbs / 100) * grams;

        updatedMeal = {
          ...existing,
          quantity: existing.quantity + 1,
          grams: existing.grams + grams,
          calories: existing.calories + addedCalories,
          protein: existing.protein + addedProtein,
          fat: existing.fat + addedFat,
          carbs: existing.carbs + addedCarbs,
          lastAddedGrams: grams,
          timestamp: now,
        };

        newState = prev.map((m) => (m.name === meal.name ? updatedMeal : m));
      } else {
        updatedMeal = {
          ...meal,
          quantity: 1,
          grams,
          calories: (meal.calories / 100) * grams,
          protein: (meal.protein / 100) * grams,
          fat: (meal.fat / 100) * grams,
          carbs: (meal.carbs / 100) * grams,
          lastAddedGrams: grams,
          timestamp: now,
        };

        newState = [...prev, updatedMeal];
      }

      setTotalCalories(newState.reduce((acc, m) => acc + m.calories, 0));
      return newState;
    });

    try {
      const snapshot = await getDocs(mealsCollection);
      const existingDoc = snapshot.docs.find(
        (doc) => doc.data().name === meal.name
      );

      if (existingDoc) {
        await updateDoc(doc(db, "meals", existingDoc.id), updatedMeal);
      } else {
        await addDoc(mealsCollection, updatedMeal);
      }
    } catch (error) {
      console.error("Error saving meal:", error);
    }
  }

  
  async function removeMeal(mealName) {
    let updatedMeal;

    setDailyLog((prev) => {
      const meal = prev.find((m) => m.name === mealName);
      if (!meal) return prev;

      let newState;
      if (meal.quantity > 1) {
        const removedGrams = meal.lastAddedGrams || meal.grams / meal.quantity;

        updatedMeal = {
          ...meal,
          quantity: meal.quantity - 1,
          grams: meal.grams - removedGrams,
          calories: meal.calories - (meal.calories / meal.grams) * removedGrams,
          protein: meal.protein - (meal.protein / meal.grams) * removedGrams,
          fat: meal.fat - (meal.fat / meal.grams) * removedGrams,
          carbs: meal.carbs - (meal.carbs / meal.grams) * removedGrams,
          lastAddedGrams: removedGrams,
        };

        newState = prev.map((m) => (m.name === mealName ? updatedMeal : m));
      } else {
        updatedMeal = null;
        newState = prev.filter((m) => m.name !== mealName);
      }

      setTotalCalories(newState.reduce((acc, m) => acc + m.calories, 0));
      return newState;
    });

    try {
      const snapshot = await getDocs(mealsCollection);
      const existingDoc = snapshot.docs.find(
        (doc) => doc.data().name === mealName
      );

      if (existingDoc) {
        const mealRef = doc(db, "meals", existingDoc.id);
        if (updatedMeal) {
          await updateDoc(mealRef, updatedMeal);
        } else {
          await deleteDoc(mealRef);
        }
      }
    } catch (error) {
      console.error("Error removing meal:", error);
    }
  }

  return (
    <FoodContext.Provider
      value={{ foods, dailyLog, totalCalories, addMeal, removeMeal }}
    >
      {children}
    </FoodContext.Provider>
  );
}
