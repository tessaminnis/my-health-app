import React, { useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";

console.log("Test var:", import.meta.env.VITE_TEST_VAR);
console.log("Supabase URL:", import.meta.env.VITE_SUPABASE_URL);
console.log("Supabase Key loaded:", !!import.meta.env.VITE_SUPABASE_KEY);

// Load values from your .env file
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_KEY;

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

export default function App() {
  const [entries, setEntries] = useState([]);

  // form state
  const [datetime, setDatetime] = useState(new Date().toISOString().slice(0, 16));
  const [bloodSugar, setBloodSugar] = useState("");
  const [insulinUnits, setInsulinUnits] = useState("");
  const [insulinType, setInsulinType] = useState("bolus"); // default bolus
  const [exerciseType, setExerciseType] = useState("");
  const [exerciseDuration, setExerciseDuration] = useState("");
  const [exerciseIntensity, setExerciseIntensity] = useState(5);
  const [foodItem, setFoodItem] = useState("");
  const [foodCBH, setFoodCBH] = useState("");
  const [mood, setMood] = useState(5);

  // load existing entries
  useEffect(() => {
    fetchEntries();
  }, []);

  async function fetchEntries() {
    const { data, error } = await supabase.from("entries").select("*").order("datetime", { ascending: false });

    if (error) {
      console.error("❌ Error fetching entries:", error.message);
    } else {
      setEntries(data);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const { error } = await supabase.from("entries").insert([
      {
        datetime: datetime,
        blood_sugar_mmol: bloodSugar === "" ? null : Number(bloodSugar),
        insulin_units: insulinUnits === "" ? null : Number(insulinUnits),
        insulin_type: insulinType,
        exercise_type: exerciseType,
        exercise_duration: exerciseDuration === "" ? null : Number(exerciseDuration),
        exercise_intensity: Number(exerciseIntensity),
        food_item: foodItem,
        food_carbs: foodCBH === "" ? null : Number(foodCBH),
        mood: Number(mood),
      },
    ]);

    if (error) {
      console.error("❌ Error inserting:", error.message);
      alert("❌ Failed: " + error.message);
    } else {
      alert("✅ Saved successfully!");
      fetchEntries(); // refresh list

      // reset form
      setDatetime(new Date().toISOString().slice(0, 16));
      setBloodSugar("");
      setInsulinUnits("");
      setInsulinType("bolus");
      setExerciseType("");
      setExerciseDuration("");
      setExerciseIntensity(5);
      setFoodItem("");
      setFoodCBH("");
      setMood(5);
    }
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">🌱 Health Log</h1>

      {/* form */}
      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-4 rounded shadow">
        <label className="block">
          <span>Date & Time</span>
          <input
            type="datetime-local"
            value={datetime}
            onChange={(e) => setDatetime(e.target.value)}
            className="w-full border p-2"
          />
        </label>

        <label className="block">
          <span>Blood Sugar (mmol)</span>
          <input
            type="number"
            step="0.1"
            value={bloodSugar}
            onChange={(e) => setBloodSugar(e.target.value)}
            className="w-full border p-2"
          />
        </label>

        <div className="flex gap-2">
          <label className="flex-1">
            <span>Insulin Units</span>
            <input
              type="number"
              value={insulinUnits}
              onChange={(e) => setInsulinUnits(e.target.value)}
              className="w-full border p-2"
            />
          </label>
          <label className="flex-1">
            <span>Insulin Type</span>
            <select
              value={insulinType}
              onChange={(e) => setInsulinType(e.target.value)}
              className="w-full border p-2"
            >
              <option value="bolus">Bolus</option>
              <option value="basal">Basal</option>
            </select>
          </label>
        </div>

        <div className="flex gap-2">
          <label className="flex-1">
            <span>Exercise Duration (min)</span>
            <input
              type="number"
              value={exerciseDuration}
              onChange={(e) => setExerciseDuration(e.target.value)}
              className="w-full border p-2"
            />
          </label>
          <label className="flex-1">
            <span>Exercise Intensity (1-10)</span>
            <input
              type="range"
              min="1"
              max="10"
              value={exerciseIntensity}
              onChange={(e) => setExerciseIntensity(e.target.value)}
              className="w-full"
            />
            <span>{exerciseIntensity}</span>
          </label>
        </div>

        <label className="block">
          <span>Exercise Type</span>
          <select
            value={exerciseType}
            onChange={(e) => setExerciseType(e.target.value)}
            className="w-full border p-2"
          >
            <option value="">-- Select --</option>
            <option value="jogging">Jogging</option>
            <option value="cycling">Cycling</option>
            <option value="swimming">Swimming</option>
            <option value="sup">SUP</option>
            <option value="kayak">Kayak</option>
            <option value="pilates">Pilates</option>
            <option value="core">Core</option>
            <option value="trampette">Trampette</option>
            <option value="weights">Weights</option>
            <option value="cross-trainer">Cross Trainer</option>
            <option value="turbo">Turbo</option>
            <option value="walk">Walk</option>
            <option value="hike">Hike</option>
            <option value="custom">Custom (type below)</option>
          </select>
        </label>

        <label className="block">
          <span>Food Item</span>
          <input
            type="text"
            value={foodItem}
            onChange={(e) => setFoodItem(e.target.value)}
            className="w-full border p-2"
          />
        </label>

        <label className="block">
          <span>Food CBH (g)</span>
          <input
            type="number"
            value={foodCBH}
            onChange={(e) => setFoodCBH(e.target.value)}
            className="w-full border p-2"
          />
        </label>

        <label className="block">
          <span>Mood (1-10)</span>
          <input
            type="range"
            min="1"
            max="10"
            value={mood}
            onChange={(e) => setMood(e.target.value)}
            className="w-full"
          />
          <span>{mood}</span>
        </label>

        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
          Save Entry
        </button>
      </form>

      {/* entries list */}
      <div className="mt-6">
        <h2 className="text-lg font-semibold mb-2">Previous Entries</h2>
        {entries.length === 0 ? (
          <p>No entries yet.</p>
        ) : (
          <ul className="space-y-2">
            {entries.map((e) => (
              <li key={e.id} className="border p-2 rounded">
                <div><strong>{new Date(e.datetime).toLocaleString()}</strong></div>
                <div>Blood Sugar: {e.blood_sugar_mmol} mmol</div>
                <div>Insulin: {e.insulin_units} ({e.insulin_type})</div>
                <div>
                  Exercise: {e.exercise_type} ({e.exercise_duration} min, Intensity {e.exercise_intensity})
                </div>
                <div>Food: {e.food_item} ({e.food_carbs}g)</div>
                <div>Mood: {e.mood}</div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
