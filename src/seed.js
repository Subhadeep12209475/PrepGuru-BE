import mongoose from "mongoose";
import dotenv from "dotenv";
import Problem from "./models/Problem.js";

dotenv.config();

/* ===== TOPIC & META DATA ===== */
const TOPICS = [
  "Array", "String", "Hash Table", "Dynamic Programming", "Tree",
  "Graph", "Greedy", "Sorting", "Binary Search", "Linked List",
  "Stack", "Queue", "Heap", "Backtracking", "Math"
];

const DIFFICULTY = ["Easy", "Medium", "Hard"];

const COMPANIES = [
  "Google", "Amazon", "Meta", "Microsoft", "Apple",
  "Netflix", "Uber", "Bloomberg"
];

/* ===== GENERATE 500 PROBLEMS ===== */
const problems = Array.from({ length: 500 }, (_, i) => {
  const topic = TOPICS[i % TOPICS.length];
  const difficulty = DIFFICULTY[i % DIFFICULTY.length];

  return {
    id: i + 1,
    title: `${topic} Problem ${i + 1}`,
    topic,
    difficulty,

    description: `
Given an input related to <b>${topic}</b>, solve the problem efficiently.

Return the correct output as per the problem requirements.
    `,

    examples: [
      {
        input: "Example input",
        output: "Example output",
        explanation: "Explanation of the example"
      }
    ],

    constraints: [
      "1 ≤ n ≤ 10⁵",
      "Values may be negative",
      "Optimize for time and space"
    ],

    followUp:
      difficulty !== "Easy"
        ? "Can you optimize this solution further?"
        : "",

    topics: [topic],
    companies: COMPANIES.slice(0, (i % 3) + 1),

    hints: [
      "Think about edge cases",
      "Try optimizing brute force",
      "Consider data structures"
    ],

    acceptance: `${(40 + (i % 30)).toFixed(1)}%`,
    solvedCount: Math.floor(Math.random() * 20000000) + 100000,

    starterCode: {
      java: `class Solution {
  public Object solve() {
    // write your code here
    return null;
  }
}`
    }
  };
});

/* ===== SEED FUNCTION ===== */
async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB connected");

    await Problem.deleteMany();
    await Problem.insertMany(problems);

    console.log("🔥 500 Problems seeded successfully");
    process.exit();
  } catch (err) {
    console.error("❌ Seeding failed", err);
    process.exit(1);
  }
}

seed();
