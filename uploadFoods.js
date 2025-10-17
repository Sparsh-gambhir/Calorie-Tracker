import { readFileSync } from "fs";
import { initializeApp, cert } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

// Load Firebase service account
import serviceAccount from "./serviceAccountKey.json" with { type: "json" };

// Initialize Firebase
initializeApp({
  credential: cert(serviceAccount),
});

const db = getFirestore();

// Load combined JSON file (foods + ingredients)
const data = JSON.parse(readFileSync("./src/data/foods.json", "utf-8"));
const foodsData = data.foods || [];
const ingredientsData = data.ingredients || [];

// Upload Foods (skip if exists)
async function uploadFoods() {
  const foodsCollection = db.collection("foods");
  for (const food of foodsData) {
    const docId = food.name.toLowerCase().replace(/\s+/g, "-"); // normalize name as doc ID
    const docRef = foodsCollection.doc(docId);
    const docSnap = await docRef.get();

    if (!docSnap.exists) {
      await docRef.set(food);
      console.log(`Added food: ${food.name}`);
    } else {
      console.log(`Skipped existing food: ${food.name}`);
    }
  }
  console.log("✅ Foods upload complete!");
}

// Upload Ingredients (skip if exists)
async function uploadIngredients() {
  const ingredientsCollection = db.collection("ingredients");
  for (const ingredient of ingredientsData) {
    const docId = ingredient.name.toLowerCase().replace(/\s+/g, "-"); // normalize name as doc ID
    const docRef = ingredientsCollection.doc(docId);
    const docSnap = await docRef.get();

    if (!docSnap.exists) {
      await docRef.set(ingredient);
      console.log(`Added ingredient: ${ingredient.name}`);
    } else {
      console.log(`Skipped existing ingredient: ${ingredient.name}`);
    }
  }
  console.log("✅ Ingredients upload complete!");
}

// Run uploads
async function main() {
  await uploadFoods();
  await uploadIngredients();
  console.log("🎉 All uploads complete!");
}

main();
